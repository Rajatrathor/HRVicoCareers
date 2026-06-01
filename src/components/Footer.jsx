export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>
              HR<span>Vico</span>
            </h3>
            <p>
              Empowering businesses with smart HR solutions. Join our team and
              build the future of human resource management.
            </p>
          </div>
          <div className="footer-col">
            <h4>Careers</h4>
            <a href="#jobs">Open Positions</a>
            <a href="#">Life at HRVico</a>
            <a href="#">Benefits</a>
            <a href="#">Internships</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Leadership</a>
            <a href="#">Press</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">contact@hrvico.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} HRVico. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
