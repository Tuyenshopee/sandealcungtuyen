import { useState } from "react";
import { FaPaste, FaRegCopy } from "react-icons/fa";
import "./LinkGenerator.css";

function LinkGenerator() {
  const [link, setLink] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    if (!link.trim()) {
      alert("Vui lòng dán link Shopee!");
      return;
    }

    try {
      const response = await fetch(
        `https://api.sandealcungtuyen.workers.dev/convert?url=${encodeURIComponent(
          link
        )}`
      );

      const data = await response.json();
console.log(data);
      if (data.success) {
        setResult(data.affiliateLink);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Không thể kết nối tới máy chủ.");
      console.error(error);
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setLink(text);
    } catch {
      alert("Không thể dán từ clipboard.");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      alert("✅ Đã sao chép link!");
    } catch {
      alert("Không thể sao chép.");
    }
  };

  return (
    <div className="link-section">
      <div className="link-card">
        <h2>🔗 DÁN LINK LẤY MGG</h2>

        <p className="description">
          Dán link sản phẩm Shopee vào ô bên dưới để tạo link deal.
        </p>

        {/* Hàng nhập link */}
        <div className="input-row">
          <input
            type="text"
            className="link-input"
            placeholder="🔗 Dán link Shopee vào đây..."
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />

          <button
            className="icon-btn"
            onClick={handlePaste}
            title="Dán"
          >
            <FaPaste />
          </button>

          <button
            className="generate-btn"
            onClick={handleGenerate}
          >
            LẤY LINK
          </button>
        </div>

        {/* Kết quả */}
        {result && (
          <div className="result-section">
            <h3>✅ Link đã tạo thành công</h3>

            <div className="input-row">
              <input
                className="link-input"
                value={result}
                readOnly
              />

              <button
                className="icon-btn"
                onClick={handleCopy}
                title="Sao chép"
              >
                <FaRegCopy />
              </button>

              <a
                href={result}
                target="_blank"
                rel="noreferrer"
              >
                <button className="generate-btn">
                  SĂN NGAY
                </button>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LinkGenerator;