import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')

// Nạp .env ở thư mục gốc (nếu có). Biến đã đặt sẵn trong môi trường (Docker) được ưu tiên.
try {
  process.loadEnvFile(path.join(rootDir, '.env'))
} catch {
  /* không có .env: dùng biến môi trường của hệ thống */
}

// mailer.js đọc biến môi trường lúc nạp module, nên phải import sau khi đã nạp .env.
const { sendMail, RECIPIENT, sleep } = await import('./mailer.js')

const app = express()
const PORT = Number(process.env.PORT || 3101)

app.disable('x-powered-by')
app.use(express.json({ limit: '32kb' }))

/**
 * CORS cho trường hợp site tĩnh chạy ở domain khác với API (hoặc khi dev: Next ở :3000, API ở :3101).
 * Liệt kê origin được phép trong CORS_ORIGINS, ngăn cách bằng dấu phẩy.
 */
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

app.use('/api', (req, res, next) => {
  const origin = req.headers.origin
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

/** Cắt bỏ ký tự xuống dòng để không ai chèn thêm header vào email. */
function clean(value, maxLength = 200) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLength)
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

app.get('/api/health', (_req, res) => res.json({ ok: true }))

/** Form đăng ký tư vấn. */
app.post('/api/register', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {}

  const name = clean(body.name)
  const email = clean(body.email)
  const phone = clean(body.phone, 40)
  const course = clean(body.course)
  const message = clean(body.message, 2000)

  if (!name || !phone || !isValidEmail(email)) {
    return res
      .status(400)
      .json({ ok: false, message: 'Vui lòng nhập đầy đủ họ tên, email và số điện thoại hợp lệ.' })
  }

  const lines = [`Họ và tên: ${name}`, `Số điện thoại: ${phone}`, `Email: ${email}`]
  if (course) lines.push(`Chương trình quan tâm: ${course}`)
  if (message) lines.push('', 'Nội dung:', message)
  lines.push(
    '',
    `Thời gian: ${new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}`,
    '',
    '--',
    'Gửi tự động từ form đăng ký tư vấn trên website VIETGEN.',
  )

  try {
    await sendMail({
      to: RECIPIENT,
      subject: `Đăng ký tư vấn - ${name}`,
      text: lines.join('\n'),
      replyTo: { name, address: email },
    })
  } catch (err) {
    console.error('[register] Gửi mail nội bộ thất bại:', err.message)
    return res.status(500).json({
      ok: false,
      message: 'Rất tiếc, đã có lỗi xảy ra. Vui lòng thử lại sau ít phút.',
    })
  }

  // Nghỉ một nhịp trước phiên SMTP thứ hai: máy chủ hay từ chối khi nhận nhiều
  // kết nối dồn dập từ cùng một nguồn.
  await sleep(2000)

  // Mail xác nhận cho khách. Gửi hỏng thì chỉ ghi log: thông tin đã về tới
  // trung tâm rồi nên không cần báo lỗi cho người vừa đăng ký.
  const confirmLines = [
    `Chào ${name},`,
    '',
    'VIETGEN đã nhận được thông tin đăng ký của bạn. Cảm ơn bạn đã quan tâm',
    'tới các khóa học ngoại ngữ trực tuyến của trung tâm.',
    '',
    'THÔNG TIN BẠN ĐÃ GỬI',
    `Họ và tên: ${name}`,
    `Số điện thoại: ${phone}`,
  ]
  if (course) confirmLines.push(`Chương trình quan tâm: ${course}`)
  confirmLines.push(
    '',
    `Tư vấn viên sẽ liên hệ với bạn qua số ${phone} trong thời gian sớm nhất`,
    'để trao đổi về lịch học, học phí và lộ trình phù hợp.',
    '',
    'Mọi thắc mắc xin liên hệ:',
    `Email: ${RECIPIENT}`,
    'Website: https://www.vietgeneducation.edu.vn',
    '',
    'Trân trọng,',
    'VIETGEN Language Education',
  )

  try {
    await sendMail({
      to: email,
      subject: 'VIETGEN đã nhận đăng ký của bạn',
      text: confirmLines.join('\n'),
      replyTo: { name: 'VIETGEN', address: RECIPIENT },
    })
  } catch (err) {
    console.error('[register] Gửi mail xác nhận cho khách thất bại:', err.message)
  }

  res.json({ ok: true, message: 'Cảm ơn bạn! VIETGEN sẽ liên hệ tư vấn trong thời gian sớm nhất.' })
})

// Phục vụ bản build tĩnh của Next.js (thư mục out/). URL sạch: /gioi-thieu/ve-chung-toi -> ve-chung-toi.html
const outDir = path.join(rootDir, 'out')
// Thư mục trùng tên trang (vd. out/gioi-thieu/ve-chung-toi/) chỉ chứa dữ liệu RSC, nên tự ánh xạ sang file .html
// trước khi tới express.static (nó sẽ chuyển hướng sang dạng có dấu "/" ở cuối rồi 404).
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next()
  let pathname
  try {
    pathname = decodeURIComponent(req.path)
  } catch {
    return next()
  }
  const clean = pathname.replace(/\/+$/, '')
  if (!clean || path.extname(clean)) return next()
  const file = path.resolve(outDir, '.' + clean + '.html')
  if (file.startsWith(outDir + path.sep) && fs.existsSync(file)) return res.sendFile(file)
  next()
})
app.use(express.static(outDir))
app.use((_req, res) => {
  const notFound = path.join(outDir, '404.html')
  res.status(404)
  if (fs.existsSync(notFound)) res.sendFile(notFound)
  else res.type('text').send('Not found')
})

app.listen(PORT, () => {
  console.log(`[server] Đang chạy tại http://localhost:${PORT} (nhận đăng ký tại ${RECIPIENT})`)
})
