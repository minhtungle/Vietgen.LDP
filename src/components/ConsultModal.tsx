"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONSULT_ENDPOINT, PROGRAM_OPTIONS } from "@/lib/config";
import { alertToast } from "@/lib/toast";

const REQUIRED = "Không được để trống";

type Values = { hoTen: string; email: string; chuongTrinhHoc: string; noiDung: string };
const EMPTY: Values = { hoTen: "", email: "", chuongTrinhHoc: PROGRAM_OPTIONS[0], noiDung: "" };

export default function ConsultModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("modal-open", open);
    return () => document.body.classList.remove("modal-open");
  }, [open]);

  const set = (key: keyof Values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const invalid = {
    hoTen: values.hoTen.trim() === "",
    email: values.email.trim() === "",
    chuongTrinhHoc: values.chuongTrinhHoc === "",
  };
  const stateClass = (key: keyof typeof invalid) => (submitted ? (invalid[key] ? " is-invalid" : " is-valid") : "");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.values(invalid).some(Boolean)) return;

    const payload = {
      thoiGian: new Date().toLocaleString("vi-VN"),
      hoTen: values.hoTen,
      email: values.email,
      chuongTrinhHoc: values.chuongTrinhHoc,
      noiDung: values.noiDung,
    };
    onClose();
    setValues(EMPTY);
    setSubmitted(false);
    alertToast("Đăng ký thành công, VIETGEN sẽ liên hệ với bạn sau ít phút", "success");

    try {
      await fetch(CONSULT_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Gửi đăng ký tư vấn thất bại", err);
    }
  }

  if (!open) return null;

  return (
    <>
      <div className="modal fade text-left show" id="form-dangkytuvan" tabIndex={-1} style={{ display: "block" }} role="dialog" aria-modal="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg" role="document">
          <form className="modal-content" onSubmit={onSubmit} noValidate>
            <div className="modal-header">
              <h3 className="modal-title text-danger fa-fade">🎁 ĐĂNG KÝ NHẬN TƯ VẤN</h3>
            </div>
            <div className="modal-body">
              <div className="row">
                <div className="col-12 col-sm-12 col-md-6">
                  <div className="position-relative">
                    <div className="form-group mb-3">
                      <label htmlFor="input-hoten">Họ tên</label>
                      <input
                        type="text"
                        className={"form-control" + stateClass("hoTen")}
                        placeholder="Nhập thông tin ..."
                        id="input-hoten"
                        value={values.hoTen}
                        onChange={set("hoTen")}
                        required
                      />
                      <div className="invalid-feedback feedback">{REQUIRED}</div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-12 col-md-6">
                  <div className="position-relative">
                    <div className="form-group mb-3">
                      <label htmlFor="input-email">Email</label>
                      <input
                        type="text"
                        className={"form-control" + stateClass("email")}
                        placeholder="Nhập thông tin ..."
                        id="input-email"
                        value={values.email}
                        onChange={set("email")}
                        required
                      />
                      <div className="invalid-feedback feedback">{REQUIRED}</div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="position-relative">
                    <div className="form-group mb-3">
                      <label className="required" htmlFor="select-chuongtrinhhoc">
                        Chương trình học đang quan tâm
                      </label>
                      <select
                        className={"form-control" + stateClass("chuongTrinhHoc")}
                        id="select-chuongtrinhhoc"
                        name="select-chuongtrinhhoc"
                        value={values.chuongTrinhHoc}
                        onChange={set("chuongTrinhHoc")}
                        required
                      >
                        <option disabled value="">
                          Chọn thông tin
                        </option>
                        {PROGRAM_OPTIONS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                      <div className="invalid-feedback feedback">{REQUIRED}</div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-12 col-md-12">
                  <div className="position-relative">
                    <div className="form-group mb-3">
                      <label htmlFor="input-noidung">Nội dung cần tư vấn</label>
                      <textarea
                        className="form-control min-h-100 max-h-200"
                        id="input-noidung"
                        rows={3}
                        placeholder="Nhập nội dung ..."
                        value={values.noiDung}
                        onChange={set("noiDung")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="submit" className="btn btn-primary ml-1">
                <span>Đăng ký</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <span>Đóng</span>
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}
