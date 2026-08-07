function AnnouncementBar() {

  const text =
    "📢 Voucher mới cập nhật mỗi ngày •    🚚 Freeship còn lượt • ❤️ Đừng quên lưu website để săn deal nhé! • 🎉 Cập nhật mã giảm giá liên tục • 💰 Hoàn xu mỗi ngày • ";

  return (
    <div className="announcement-bar">

      <div className="announcement-track">

        <span>{text}</span>
        <span>{text}</span>

      </div>

    </div>
  );
}

export default AnnouncementBar;