import React from "react";
import logo from "../images/footerlogo.png";
import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react";



const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-black text-primary-content p-10">
        <aside>
          <img src={logo} alt="" />
          <p className="font-light my-5">
            Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to <br /> business shipments — we deliver on time, every time.
            
          </p>
          
          <div className="my-2 ">
             <ul
              tabIndex="-1"
              className="flex  gap-5"
            >
              <li>
                <a>Services</a>
              </li>

              <li>
                <a>Coverage</a>
              </li>
              <li>
                <a>About Us</a>
              </li>
              <li>
                <a>Pricing</a>
              </li>
              <li>
                <a>Blog</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>
        </aside>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a>
              <Facebook color="#0017c2" />
            </a>
            <a>
             <Twitter color="#0017c2" />
            </a>
            <a>
              <Linkedin color="#0017c2" />
            </a>
            <a>
              <Youtube color="#c20505" />
            </a>
          </div>
        </nav>
        <div><p>Devolop by <span className="text-blue-500">Mahfuz Ahmed</span></p></div>
      </footer>
    </div>
  );
};

export default Footer;
