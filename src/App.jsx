import React from "react";

function App() {
  return (
    <>
      <HeroSection />
      <WorkList/>
      <MainContent />
    </>
  );
}

export default App;

const HeroSection = () => {
  return (
    <div className="hero-container">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 shadow-sm">
        <div className="container">
          <a
            className="navbar-brand fw-bold d-flex align-items-center"
            href="#"
          >
            <img
              src="./imgs/logo.png"
              alt="logo"
              height="32"
              className="me-2"
            />
          </a>
          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav">
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Биржа
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Проекты
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Конкурсы
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Создать
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Создать заказ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <a href="#" className="btn btn-outline-success me-2">
              Регистрация
            </a>
            <a href="#" className="btn btn-success">
              Войти
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container hero-content py-5">
        <div className="row align-items-center">
          {/* Left side */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">
              Покупайте фриланс-услуги <br />
              <span className="text-success">в два клика</span>
            </h2>
            <p className="text-muted mb-4">
              Work — площадка работы продавцов, которую можно купить как товар в
              магазине.
            </p>

            <div className="d-flex mb-3">
              <input
                type="text"
                className="form-control me-2 shadow-sm"
                placeholder="Что нужно сделать?"
              />
              <button className="btn btn-warning text-white">Найти</button>
            </div>

            <p className="text-secondary mb-2">
              Выбирайте рубрику, чтобы начать:
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge bg-light text-dark px-3 py-2">Дизайн</span>
              <span className="badge bg-light text-dark px-3 py-2">Тексты</span>
              <span className="badge bg-light text-dark px-3 py-2">
                Маркетинг
              </span>
              <span className="badge bg-light text-dark px-3 py-2">
                IT и разработка
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="col-md-6 text-center position-relative">
            <div className="hero-image-wrapper mx-auto position-relative">
              <img
                src="./imgs/heder.png"
                alt="Freelancer"
                className="img-fluid rounded-circle hero-image"
              />
              <div className="rating-badge position-absolute"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



const works = [
  {
    title: 'Создание дизайна интернет-магазина',
    author: 'Алиса Джумаева',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt...',
    img: './imgs/author1.png',
  },
  {
    title: 'Верстка лендинг пейдж',
    author: 'Анвар Ахмедов',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt...',
    img: './imgs/author2.png',
  },
  {
    title: 'Сделать дизайн сайта каталога и посадить на любой кейфрейм...',
    author: 'Гульнора Турсунова',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt...',
    img: './imgs/author3.png',
  },
  {
    title: 'Продвижение Instagram',
    author: 'Исломжон Алиев',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt...',
    img: './imgs/author4.png',
  },
  {
    title: 'Срочно! Нужен UX/UI дизайнер',
    author: 'Феруза Якубова',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt...',
    img: './imgs/author5.png',
  }
];

const WorkList = () => {
  return (
    <div className="container my-5">
      <h3 className="fw-bold mb-4">Актуальные ворки</h3>
      <div className="row">
        {works.map((work, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h6 className="fw-semibold">{work.title}</h6>
                <div className="d-flex align-items-center my-2">
                  <img src={work.img} alt={work.author} className="rounded-circle me-2" width="32" height="32" />
                  <small className="text-muted">{work.author}</small>
                </div>
                <p className="text-muted small">{work.description}</p>
                <button className="btn btn-outline-success btn-sm">Посмотреть</button>
              </div>
            </div>
          </div>
        ))}

        {/* So‘nggi blok - "Смотреть все ворки" */}
        <div className="col-md-4 mb-4">
          <div className="card h-100 d-flex align-items-center justify-content-center text-center see-all-card">
            <a href="#" className="text-success fw-semibold text-decoration-none">
              Смотреть все ворки →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};



const freelancers = [
  {
    name: "Doston Ismoilov",
    title: "Frontend dasturchi",
    rating: 5,
    img: "./imgs/freelancer1.png",
  },
  {
    name: "Laylo Akramova",
    title: "Grafik dizayner",
    rating: 4.8,
    img: "./imgs/freelancer2.png",
  },
  {
    name: "Azizbek Umarov",
    title: "SMM mutaxassisi",
    rating: 5,
    img: "./imgs/freelancer3.png",
  },
];

const MainContent = () => {
  return (
    <div className="main-content bg-light py-5">
      {/* Eng yaxshi freelancerlar */}
      <div className="container">
        <h3 className="text-center fw-bold mb-5">Топ фрилансеры</h3>
        <div className="row justify-content-center">
          {freelancers.map((user, idx) => (
            <div className="col-md-3 text-center mb-4" key={idx}>
              <img
                src={user.img}
                alt={user.name}
                className="rounded-circle mb-3"
                width="150"
                height="150"
              />
              <h5 className="fw-semibold">{user.name}</h5>
              <p className="text-muted">{user.title}</p>
              <span className="text-warning">⭐ {user.rating}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Yozuvli sarlavha va shakl */}
      <div className="cta-section bg-warning text-dark py-5 mt-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <h4 className="fw-bold">
                Хотите быть на шаг впереди конкурентов?
              </h4>
              <p className="mb-3">
                Оставьте заявку, и мы поможем вам подобрать лучших исполнителей.
              </p>
              <button className="btn btn-dark">Оставить заявку</button>
            </div>
            <div className="col-md-6 text-center">
              <img
                src="./imgs/notebook.jpg"
                alt="Notebook"
                className="img-fluid"
                style={{ maxHeight: "220px" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-section bg-white py-5 border-top mt-5">
        <div className="container">
          <div className="row text-start">
            <div className="col-md-3">
              <h6 className="fw-bold">Топ категории</h6>
              <ul className="list-unstyled text-muted">
                <li>Дизайн</li>
                <li>Тексты</li>
                <li>Разработка</li>
                <li>Аудио/Видео</li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold">О проекте</h6>
              <ul className="list-unstyled text-muted">
                <li>О нас</li>
                <li>Как это работает</li>
                <li>Блог</li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold">Поддержка</h6>
              <ul className="list-unstyled text-muted">
                <li>Центр помощи</li>
                <li>Связаться с нами</li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold">Мы в соцсетях</h6>
              <div className="d-flex gap-3">
              <i className="fa-brands fa-facebook fs-4"></i>
              <i className="fa-brands fa-square-twitter fs-4"></i> 
              <i className="fa-brands fa-square-instagram fs-4"></i> 
              <i className="fa-brands fa-linkedin-in fs-4"></i>
              </div>
            </div>
          </div>
          <div className="text-center mt-4 text-muted small">
            © 2025 Worktap. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
};
