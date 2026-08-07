import "./CommunityCard.css";
import { FaUsers } from "react-icons/fa";
function CommunityCard() {
  return (
    <div className="community-section">

      <h2 className="community-title">
  <FaUsers className="community-icon" />
  CỘNG ĐỒNG SĂN DEAL
</h2>

      <div className="community-grid">

        {/* ZALO */}

        <div className="community-card">

          <div className="community-top">

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg"
              alt="Zalo"
            />

            <div>
              <h3>Group Zalo</h3>

              <p>
                Nhận deal xịn sớm nhất mỗi ngày
                <br />
                và nhiều voucher ưu đãi độc quyền.
              </p>

            </div>

          </div>

          <a
            href="https://zalo.me/g/horubf286"
            target="_blank"
            rel="noreferrer"
          >
            <button className="zalo-btn">
              THAM GIA NGAY →
            </button>
          </a>

        </div>

        {/* FACEBOOK */}

        <div className="community-card">

          <div className="community-top">

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
              alt="Facebook"
            />

            <div>

              <h3>Fanpage Facebook</h3>

              <p>
                Cập nhật deal ngon, mã giảm giá mới
                <br />
                đồng hành cùng mẹ bỉm - tiết kiệm mỗi ngày.
              </p>

            </div>

          </div>

          <a
            href="https://www.facebook.com/share/1F8fPwCDRf/"
            target="_blank"
            rel="noreferrer"
          >
            <button className="facebook-btn">
              THEO DÕI NGAY →
            </button>
          </a>

        </div>

      </div>

    </div>
  );
}

export default CommunityCard;