import "../styles/Header.scss";
import titleIcon from "./Logo/logo.png";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header_brand">
          <img src={titleIcon} alt="logo" className="header_icon" />
          <h1 className="header_title">FOCUS</h1>
        </div>
        <div className="header_bar">
          <input
            className="header_search"
            placeholder="Быстрый поиск..."
            type="search"
          />
          <div className="header_buttons">
            <button className="btn-primary">➕ Создать</button>
            <button className="btn">📋 Доски</button>
            <button className="btn">📝 Заметки</button>
            <button className="btn">⭐ Избранное</button>
            <button className="btn">📅 Календарь</button>
          </div>
        </div>
        <div className="header_avatar" title="Профиль">
          👤
        </div>
      </div>
    </header>
  );
}

export default Header;
