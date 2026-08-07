import logo from "../assets/logo.jpg";

function Header() {
  return (
    <div className="header">

      <img src={logo} alt="Logo" className="logo" />

      <div className="header-content">

        <h1>
          SĂN DEAL CÙNG TUYỀN</h1>

        <div className="feature-list">

          <div className="feature">
            <div className="icon">🎁</div>
            <span>Tổng hợp deal ngon</span>
          </div>


          <div className="feature">
            <div className="icon">🎫</div>
            <span>Mã giảm giá xịn</span>
          </div>

          <div className="feature">
            <div className="icon">💰</div>
            <span>Hoàn xu mỗi ngày</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Header;