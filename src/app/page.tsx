import Image from "next/image";

export default function Home() {
  return (
    <div className="container-fluid main">
      <h1 className="text-center p-5">
        Welcome to my <span className="text-center text-primary">Project library</span>{" "}
      </h1>
      <h3 className="text-center ">
        This library includes my major as well as minor projects.
      </h3>

      <div className="row py-3 mx-4 ">
        <div className="col-12  pb-4 col-md-3">
          <div className="card  ">
            <Image
              src="/Screenshot (5).png"
              className="card-img-top img img-fluid"
              alt="PORTFOLIO"
              width={500}
              height={300}
              priority
            />
            <div className="card-body ">
              <h5 className="card-title ">PORTFOLIO</h5>
              <div className="card-text ">
                <b>Portfolio</b> <br />
                <p>
                  {" "}
                  <b>Techstack -</b> HTML, CSS, Boottstrap, JavaScript.
                </p>
              </div>
              <a href="https://portfolioo001.netlify.app" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
              <a href="https://github.com/rmvenu2712/Po-Fo.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
            </div>
          </div>
        </div>

        {/* Currency Converter */}
        <div className="col-12  pb-4 col-md-3">
          <div className="card  ">
            <Image
              src="https://cdn.dribbble.com/users/37585/screenshots/19288260/02b4bbef-ee75-4cd3-9b44-46e6f9820e82_4x.png?resize=768x576&vertical=center"
              className="card-img-top img img-fluid"
              alt="CURRENCY CONVERTER"
              width={768}
              height={576}
            />
            <div className="card-body ">
              <h5 className="card-title ">CURRENCY CONVERTER</h5>
              <div className="card-text">
                {" "}
                <b>Currency Converter</b> <br />
                <p>
                  {" "}
                  <b> Techstack -</b> HTML, CSS, Java Script(Using API).
                </p>
              </div>
              <a href="http://currence-converter.netlify.app" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
              <a href="https://github.com/rmvenu2712/CurenceConverter.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
            </div>
          </div>
        </div>

        {/* BMi CALCULATER */}
        <div className="col-12  pb-4 col-md-3">
          <div className="card  ">
            <Image
              src="https://cdn.dribbble.com/users/2434327/screenshots/11125885/media/cef4825b22592e0573a5d3d619a80252.png?resize=320x240&vertical=center"
              className="card-img-top img img-fluid"
              alt="BMI CALCULATER"
              width={320}
              height={240}
            />
            <div className="card-body ">
              <h5 className="card-title ">BMI CALCULATER</h5>
              <div className="card-text ">
                <b>BMI Calculater</b> <br />
                <p>
                  {" "}
                  <b>Techstack -</b> HTML, CSS, Boottstrap, JavaScript.
                </p>
              </div>
              <a href="https://bmicalculater001.netlify.app" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
              <a href="https://github.com/rmvenu2712/Orgbmi.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
            </div>
          </div>
        </div>

        {/* React Project */}
        <div className="col-12 col-md-3">
          <div className="card p-card ">
            <Image
              src="https://cdn.dribbble.com/userupload/7500450/file/original-c2b7626aae672866c404739411e48fd6.png?resize=320x240&vertical=center"
              className="card-img-top img-fluid"
              alt="REACT PROJECTS"
              width={320}
              height={240}
            />
            <div className="card-body p-card ">
              <h5 className="card-title">REACT PROJECTS</h5>
              <div className="card-text  ">
                <b>React Project</b> <br />
                <p>
                  {" "}
                  <b>Todo List, Validation Form, Simple Counter :</b>
                  <br />
                  <b>Techstack -</b> React JS , bootstrap.
                </p>
              </div>
              <a href="https://recproj.netlify.app" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
              <a href=" https://github.com/rmvenu2712/Reactproject.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="row py-3 mx-4 ">
        {/* simple counterr */}
        <div className="col-12   pb-4 col-md-3 ">
          <div className="card p-card ">
            <Image
              src="https://i.pinimg.com/originals/95/68/69/956869f6091e5d13735bcb06fb4a89cf.gif"
              alt="SIMPLE COUNTER"
              className="img img-fluid"
              width={320}
              height={240}
              unoptimized
            />
            <div className="card-body  p-card ">
              <h5 className="card-title ">SIMPLE COUNTER</h5>
              <div className="card-text">
                {" "}
                <b>Simple Couter</b> <br />
                <p>
                  {" "}
                  <b>Techstack -</b> <br /> HTML, CSS, JavaScript.
                </p>
              </div>
              <a href="https://js-counter001.netlify.app/" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#f3f3f3" }}></i>
              </a>
              <a href="https://github.com/rmvenu2712/Js-Counter.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
            </div>
          </div>
        </div>

        {/* Validation Form */}
        <div className="col-12   pb-4 col-md-3 ">
          <div className="card p-card ">
            <Image
              src="https://cdn.dribbble.com/userupload/9156589/file/original-a382e2bc490177cb0f128f4de6c2ffe9.png?resize=320x240&vertical=center"
              alt="Validation Form"
              className="img img-fluid"
              width={320}
              height={240}
            />
            <div className="card-body p-card ">
              <h5 className="card-title ">Validation Form</h5>
              <div className="card-text">
                {" "}
                <b>Validation Form</b> <br />
                <p>
                  {" "}
                  <b>Techstack -</b>HTML, CSS, Boottstrap, JavaScript.
                </p>
              </div>
              <a href="https://validationjsform.netlify.app" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
              <a href="https://github.com/rmvenu2712/jsForm2.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#fdfdfd" }}></i>
              </a>
            </div>
          </div>
        </div>

        {/* Event page */}
        <div className="col-12   pb-4 col-md-3 ">
          <div className="card  ">
            <Image
              src="https://i.pinimg.com/564x/e5/b9/0b/e5b90b8c09cde071d2447fb2da458cd9.jpg"
              alt="EVENT WEBSITE DESIGN"
              className="card-img-top img img-fluid"
              width={564}
              height={800}
            />
            <div className="card-body  ">
              <h5 className="card-title ">EVENT WEBSITE DESIGN</h5>
              <div className="card-text">
                {" "}
                <b>Event website design</b> <br />
                <p>
                  {" "}
                  <b>Techstack -</b>HTML, CSS.
                </p>
              </div>
              <a href="https://rmvenu2712.github.io/EventPage/" className="btn ">
                <i className="fa-regular fa-eye fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
              <a href="https://github.com/rmvenu2712/EventPage.git" className="btn ">
                <i className="fa-brands fa-github fa-xl" style={{ color: "#ffffff" }}></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
