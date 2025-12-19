import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <h2 className="section-title">Contact<span>()</span></h2>

      <div className="contact-container">
        <div className="map">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15282225.79979123!2d73.7250245393691!3d20.750301298986563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1702888000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="India Map"
          ></iframe>
        </div>

        <div className="contact-form">
          <h3>
            Get in <span>Touch</span>
          </h3>

          <p className="contact-desc">
            Enim tempor eget pharetra facilisis sed maecenas adipiscing. Eu leo
            molestie vel, ornare non id blandit netus.
          </p>

          <input type="text" placeholder="Name*" />
          <input type="email" placeholder="Email*" />
          <input type="text" placeholder="Phone number*" />
          <select>
            <option>How did you find us?</option>
          </select>

          <button>SEND</button>

          <div className="contact-info">
            <div className="contact-info-item">
              <div className="contact-info-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 4C6.67157 4 6 4.67157 6 5.5V7.25C6 7.44891 6.07902 7.63968 6.21967 7.78033L8.24005 9.80071C8.40343 9.96409 8.4916 10.1918 8.4747 10.4226C8.38813 11.6031 8.78529 12.8131 9.65901 13.6868C10.5327 14.5605 11.7428 14.9577 12.9232 14.8711C13.1541 14.8542 13.3818 14.9424 13.5451 15.1058L15.5655 17.1261C15.7062 17.2668 15.8969 17.3458 16.0958 17.3458H17.8458C18.6742 17.3458 19.3458 16.6742 19.3458 15.8458V14.25C19.3458 13.6977 18.9381 13.2297 18.3913 13.1589L15.8164 12.8255C15.3872 12.77 14.9642 12.9504 14.7138 13.3037L14.0834 14.1943C11.9202 13.5663 10.2445 11.8906 9.61645 9.7274L10.5071 9.09699C10.8604 8.84659 11.0408 8.42357 10.9853 7.99437L10.6519 5.41947C10.5811 4.87269 10.1131 4.465 9.56079 4.465H7.5Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="contact-info-title">PHONE</div>
              <div className="contact-info-value">05 5432 1234</div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 7C7 5.34315 8.34315 4 10 4H14C15.6569 4 17 5.34315 17 7V8H7V7Z" fill="currentColor"/>
                  <path d="M6 10C4.89543 10 4 10.8954 4 12V16C4 17.1046 4.89543 18 6 18H7V20H17V18H18C19.1046 18 20 17.1046 20 16V12C20 10.8954 19.1046 10 18 10H6ZM7 14C7 13.4477 7.44772 13 8 13H16C16.5523 13 17 13.4477 17 14V15C17 15.5523 16.5523 16 16 16H8C7.44772 16 7 15.5523 7 15V14Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="contact-info-title">FAX</div>
              <div className="contact-info-value">05 5432 1234</div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6Z" fill="currentColor"/>
                  <path d="M6 7.5C6 7.22386 6.22386 7 6.5 7H17.5C17.7761 7 18 7.22386 18 7.5V8.12909L12.5714 12.2C12.2143 12.4679 11.7857 12.4679 11.4286 12.2L6 8.12909V7.5Z" fill="#1f1f1f"/>
                  <path d="M6 10.3709V16.5C6 16.7761 6.22386 17 6.5 17H17.5C17.7761 17 18 16.7761 18 16.5V10.3709L13.6286 13.65C12.5571 14.4536 11.4429 14.4536 10.3714 13.65L6 10.3709Z" fill="#1f1f1f"/>
                </svg>
              </div>
              <div className="contact-info-title">EMAIL</div>
              <div className="contact-info-value">info@marcc.com.au</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
