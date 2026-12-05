import Navbar from "@/components/Navbar";
import heroImg from "../../assets/hero.jpg";
import aboutImg from "../../assets/about.jpg";
import service1Img from "../../assets/service1.jpg";
import service2Img from "../../assets/service2.jpg";
import service3Img from "../../assets/service3.jpg";
import service4Img from "../../assets/service4.jpg";
import routeImg from "../../assets/route.jpg";
import mem1 from "../../assets/mem1.jpg";
import mem2 from "../../assets/mem2.jpg";
import mem3 from "../../assets/mem3.jpg";
import mem4 from "../../assets/mem4.jpg";
import mem5 from "../../assets/mem5.jpg";
import mem6 from "../../assets/mem6.jpg";
import footer from "../../assets/trang5.jpg";
import logo from "../../assets/logo.png";
import {
    ArrowRight,
    BusFront,
    CalendarDays,
    Check,
    Globe2,
    Mail,
    MapPin,
    Menu,
    Phone,
    Sparkles,
    Users,
    X,
    Zap,
} from 'lucide-react';

const hotline = '[HOTLINE]'

const NAVITEMS = [
    ['Trang chủ', '#hero-section'],
    ['Về chúng tôi', '#about'],
    ['Dịch vụ', '#service'],
    ['Đội xe', '#fleet'],
    ['Tuyến đường', '#route'],
    ['Liên hệ', '#contact'],
]

const MEMORIES = [
    { id: 1, image: mem1, location: "Hà Giang" },
    { id: 2, image: mem2, location: "Nha Trang" },
    { id: 3, image: mem3, location: "Lào Cai" },
    { id: 4, image: mem4, location: "Cà Mau" },
    { id: 5, image: mem5, location: "Phú Yên" },
    { id: 6, image: mem6, location: "Hà Nội" },
]

const HomePage = () => {
    return (
        <div>
            <div className="hero-section" id="hero-section">
                <div className="navbar">
                    <a className="text-link" href="#hero-section">Trang chủ</a>
                    <a className="text-link" href="#about">Về chúng tôi</a>
                    <a className="text-link" href="#service">Dịch vụ</a>
                    <a className="text-link" href="#fleet">Đội xe</a>
                    <a className="text-link" href="#route">Tuyến đường</a>
                    <a className="text-link" href="#contact">Liên hệ</a>
                    <span>VI/EN</span>
                    <span>Hotline</span>
                </div>
                <img src={logo.src} alt="" className="hero-logo" />
                <img src={heroImg.src} alt="" className="hero-img" />
                <div className="hero-content">
                    <h1>CÔNG TY TNHH VẬN TẢI VÀ DU LỊCH THUÝ HẰNG</h1>
                    <h2>Your Trip Our Mission</h2>
                    <p>Dịch vụ vận tải hành khách và cho thuê xe du lịch có tài xế.
                        Đưa đón linh hoạt, phục vụ mọi hành trình trên toàn quốc.</p>
                    <div className="hero-buttons">
                        <button className="call-action">
                            <span>Gọi ngay</span>
                            <Phone size={16} />
                        </button>
                        <button className="explore-action">
                            <span>Khám phá dịch vụ</span>
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="about" id="about">
                <div className="about-image">
                    <img src={aboutImg.src} alt="" />
                    <div className="since-tag">
                        <div className="since">SINCE</div>
                        <div>2001</div>
                    </div>
                </div>
                <div className="about-content">
                    <p className="about-line1">Về Thúy Hằng</p>
                    <h2 className="about-line2">
                        Mỗi hành trình,
                        <br />
                        <em>một sự an tâm.</em>
                    </h2>
                    <p className="about-line3">Thúy Hằng cung cấp dịch vụ vận tải hành khách và cho thuê xe du lịch có tài xế, phục vụ nhu cầu di chuyển đa dạng tại Việt Nam.</p>
                    <p className="about-line4">Từ chuyến đi cá nhân đến đoàn thể, bạn chủ động điểm đến và thời gian. Chúng tôi chăm chút từng chặng đường bằng sự an toàn, đúng giờ và tận tâm.</p>
                    <a className="text-link" href="#contact">Tìm hiểu thêm <ArrowRight size={20} /></a>
                </div>
            </div>

            <div className="service" id="service">
                <div className="service-content">
                    <h1>DỊCH VỤ CỦA CHÚNG TÔI</h1>
                    <h2>Đi cùng bạn, theo cách bạn muốn.</h2>
                    <p>Linh hoạt điểm đến. Chủ động lịch trình. Một người bạn đồng hành đáng tin cậy cho mọi nhu cầu di chuyển.</p>
                </div>
                <div className="service-type">
                    <div className="service1">
                        <img src={service1Img.src} alt="" className="" />
                        <h2 className="">Du lịch & tham quan</h2>
                        <p className="">Đồng hành cùng gia đình, nhóm bạn và đoàn thể trên mọi hành trình khám phá Việt Nam.</p>
                        <a className="text-link" href="#contact">LIÊN HỆ TƯ VẤN <ArrowRight size={16} /></a>
                    </div>
                    <div className="service2">
                        <img src={service2Img.src} alt="" className="" />
                        <h2 className="">Đưa đón sân bay & liên tỉnh</h2>
                        <p className="">Đón trả đúng giờ, di chuyển linh hoạt giữa sân bay, thành phố và các tỉnh thành.</p>
                        <a className="text-link" href="#contact">LIÊN HỆ TƯ VẤN <ArrowRight size={16} /></a>
                    </div>
                    <div className="service3">
                        <img src={service3Img.src} alt="" className="" />
                        <h2 className="">Đưa đón nhân viên & học sinh</h2>
                        <p className="">Giải pháp vận chuyển ổn định, an toàn và phù hợp cho nhu cầu đưa đón hằng ngày.</p>
                        <a className="text-link" href="#contact">LIÊN HỆ TƯ VẤN <ArrowRight size={16} /></a>
                    </div>
                    <div className="service4">
                        <img src={service4Img.src} alt="" className="" />
                        <h2 className="">Cưới hỏi, công tác & khác</h2>
                        <p className="">Phục vụ các chuyến đi riêng, sự kiện, đám cưới và nhu cầu di chuyển theo lịch trình của bạn.</p>
                        <a className="text-link" href="#contact">LIÊN HỆ TƯ VẤN <ArrowRight size={16} /></a>
                    </div>
                </div>
            </div>

            <div className="fleet" id="fleet">
                <div className="fleet-content">
                    <h1>ĐỘI XE</h1>
                    <h2>Chọn đúng xe cho hành trình của bạn.</h2>
                    <p>Đội xe đa dạng từ 4 đến 45 chỗ, được vệ sinh và bảo dưỡng định kỳ. Liên hệ để chúng tôi gợi ý lựa chọn phù hợp.</p>
                </div>
                <div className="fleet-image">
                    <div className="type1">
                        <img src={service2Img.src} alt="" className="" />
                        <p>16 chỗ</p>
                    </div>
                    <div className="type2">
                        <img src={service1Img.src} alt="" className="" />
                        <p>29 chỗ</p>
                    </div>
                    <div className="stype3">
                        <img src={service3Img.src} alt="" className="" />
                        <p>34 chỗ</p>
                    </div>
                    <div className="type4">
                        <img src={service4Img.src} alt="" className="" />
                        <p>45 chỗ</p>
                    </div>
                </div>
            </div>
            <div className="route" id="route">
                <img src={routeImg.src} alt="" />
                <div className="route-content">
                    <h1 className="eyebrow">Tuyến đường</h1>
                    <h2>Từ thành phố,
                        <br />
                        <em>đi muôn nơi.</em>
                    </h2>
                    <p>Khởi hành từ TP. Hồ Chí Minh và Đồng Nai, Thúy Hằng phục vụ các điểm đến trên toàn quốc theo lịch trình của bạn.</p>
                    <div className="route-list">
                        <div>
                            <MapPin size={19} />
                            <span><small>Khởi hành</small>TP. Hồ Chí Minh · Đồng Nai</span>
                        </div>
                        <div>
                            <Zap size={19} />
                            <span><small>Điểm đến</small>Các tỉnh thành Việt Nam</span>
                        </div>
                    </div>
                    <button className="call-action">
                        <span>Liên hệ báo giá</span>
                        <Phone size={16} />
                    </button>
                    <p className="route-note">Giá thay đổi theo loại xe, ngày đi, cuối tuần, lễ tết và chi tiết chuyến đi.</p>
                </div>
            </div>
            <div className="whyUs" id="whyUs">
                <img src={aboutImg.src} alt="" />
                <div className="whyUs-content">
                    <h1>VÌ SAO CHỌN THUÝ HẰNG</h1>
                    <h2>Điều tạo nên,</h2>
                    <h3>một chuyến đi tốt.</h3>
                    <div className="benefits">
                        {[['Kinh nghiệm từ năm 2006', 'Vững vàng qua từng cung đường.'],
                        ['Xe sạch sẽ, bảo dưỡng định kỳ', 'Thoải mái trong từng khoảnh khắc.'],
                        ['Đón khách đúng giờ', 'Tôn trọng thời gian của bạn.'],
                        ['Giá cả hợp lý, minh bạch', 'Tư vấn rõ ràng trước mỗi chuyến đi.'],
                        ['Hỗ trợ khách hàng 24/7', 'Luôn sẵn sàng khi bạn cần.']]
                            .map(([title, text]) =>
                                <div className="benefit" key={title}>
                                    <span className="check-badge"><Check size={20} /></span>
                                    <div><strong>{title}</strong><p>{text}</p></div>
                                </div>)}
                    </div>
                </div>
            </div>
            <div className="memory" id="memory">
                <div className="memory-title">
                    <h1>Hình ảnh thực tế</h1>
                    <h2>Những chuyến đi đáng nhớ.</h2>
                </div>
                <div className="memory-image">
                    {MEMORIES.map(({ id, image, location }) => (
                        <figure className="gallery-item" key={id}>
                            <img src={image.src} alt={location} />
                            <figcaption>{location}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
            <div className="contact" id="contact">
                <div className="contact-content">
                    <h1>Liên hệ với chúng tôi</h1>
                    <h2>
                        Sẵn sàng cho <br />
                        <span>hành trình tiếp theo?</span>
                    </h2>
                    <p>Hãy chia sẻ nhu cầu di chuyển của bạn. <br /> Du lịch Thuý Hằng sẽ tư vấn phương án phù hợp.</p>
                </div>
                <div className="contact-form">
                    <h3>Gửi yêu cầu tư vấn</h3>
                    <form action="https://api.web3forms.com/submit" method="POST">
                        <input type="hidden" name="access_key" value="1bdee418-d71e-43a6-af68-3ef8437ee135" />
                        <div className="form-group">
                            <label htmlFor="username">HỌ VÀ TÊN</label>
                            <input type="text" id="username" name="username" placeholder="Tên của bạn" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">SỐ ĐIỆN THOẠI</label>
                            <input type="tel" id="phone" name="phone" placeholder="Số điện thoại" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">NỘI DUNG CẦN TƯ VẤN</label>
                            <textarea id="message" name="message" rows={3}
                                placeholder="Bạn đang cần hỗ trợ cho chuyến đi nào?" />
                        </div>

                        <button type="submit" className="submit">
                            <span>Gửi yêu cầu</span>
                            <ArrowRight size={18} />
                        </button>
                    </form>
                </div>
            </div>
            <footer className="footer">
                <div className="footer-main">
                    <div className="footer-brand">
                        <p>CÔNG TY TNHH VẬN TẢI VÀ DU LỊCH THÚY HẰNG</p>
                        <span>Your Trip – Our Mission</span>
                    </div>
                    <div>
                        <p className="footer-label">Khám phá</p>
                        {NAVITEMS.slice(0, 5).map(([label, href]) => <a href={href} key={href}>{label}</a>)}
                    </div>
                    <div>
                        <p className="footer-label">Kết nối</p>
                        <a href={`tel:${+84913779549}`}><Phone size={15} /> 0913 779549</a>
                        <a href="mailto:nganhelen2@gmail.com"><Mail size={15} /> thuyhangtravel@gmail.com</a>
                        <a
                            href="https://maps.app.goo.gl/YOUR_SHORT_LINK"
                            target="_blank"
                            rel="noopener noreferrer"
                        ><MapPin size={15} />
                            1360 khu phố Trần Cao Vân, Dầu Giây, Đồng Nai, Việt Nam
                        </a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2024 Thúy Hằng Travel Service. All rights reserved.</span>
                    <span>Mã số thuế: [MÃ SỐ THUẾ]</span>
                    <a href="#hero-section">Về đầu trang ↑</a>
                </div>
            </footer>
            <button id="scroll-top-button" className="scroll-top">TOP</button>
        </div>
    );
};
export default HomePage;