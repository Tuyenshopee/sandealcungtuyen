import "./NoticeCard.css";

function NoticeCard() {
  return (
    <div className="notice-card">
      <h2>📢 LƯU Ý</h2>

      <p className="notice-text">
        Nếu chưa thấy voucher <strong>Facebook / Instagram / YouTube</strong>,
        hãy thử:
      </p>

      <ul>
        <li>✔ Cập nhật ứng dụng Shopee lên phiên bản mới nhất.</li>
        <li>✔ Đăng nhập bằng tài khoản khác.</li>
        <li>✔ Kiểm tra lại các voucher đang khả dụng trong tài khoản.</li>
      </ul>
    </div>
  );
}

export default NoticeCard;