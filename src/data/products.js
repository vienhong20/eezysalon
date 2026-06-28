import {
  CalendarCheck,
  Globe,
  Bot,
  MonitorPlay,
  CreditCard,
  LayoutGrid,
  Split,
  ShieldCheck,
  Eye,
  MapPin,
  Camera,
  Star,
  PhoneCall,
  Languages,
  Clock,
  Sparkles,
  TrendingUp,
  BadgeCheck,
  Wallet,
} from "lucide-react";
import {
  TurnVisual,
  MarketingVisual,
  ReceptionVisual,
  SignageVisual,
  PayVisual,
} from "../components/visuals";

// ============================================================
// 5 trụ cột sản phẩm — nguồn dữ liệu chung cho Navbar + trang sản phẩm.
// ============================================================
export const products = [
  {
    slug: "eezyturn",
    href: "/eezyturn",
    name: "EezyTurn",
    short: "Hệ thống quản lý chia Turn & chống cãi vã",
    icon: CalendarCheck,
    Visual: TurnVisual,
    heroTitle: "Chia Turn tự động, công bằng — chấm dứt cãi vã",
    heroSub:
      "Thuật toán Polished & FIFO tự động tính Full/Half turn, chia combo và chặn turn thông minh để bảo vệ lịch hẹn. Thợ yên tâm, chủ tiệm nhẹ đầu.",
    features: [
      {
        icon: LayoutGrid,
        title: "Full / Half turn tự động",
        desc: "Tính điểm turn chính xác theo từng dịch vụ, không còn tranh cãi.",
      },
      {
        icon: Split,
        title: "Chia combo thông minh",
        desc: "Khách làm nhiều dịch vụ được tách turn hợp lý, công bằng cho thợ.",
      },
      {
        icon: ShieldCheck,
        title: "Chặn turn bảo vệ lịch hẹn",
        desc: "Giữ slot cho khách đặt trước, không bị nhảy turn lộn xộn.",
      },
      {
        icon: Eye,
        title: "Minh bạch realtime",
        desc: "Mọi thợ nhìn chung một bảng turn — minh bạch tuyệt đối.",
      },
    ],
    steps: [
      { title: "Khách check-in", desc: "Lễ tân hoặc AI thêm khách vào hàng đợi." },
      { title: "Thuật toán chia turn", desc: "FIFO + điểm turn tự gán thợ phù hợp." },
      { title: "Bảng cập nhật realtime", desc: "Cả tiệm thấy ngay, không ai cãi." },
    ],
    benefits: [
      "Chấm dứt cãi vã chia turn",
      "Tăng tốc độ phục vụ khách",
      "Thợ hài lòng, gắn bó lâu dài",
      "Chủ tiệm không phải đứng phân xử",
    ],
  },
  {
    slug: "eezymarketing",
    href: "/eezymarketing",
    name: "EezyMarketing",
    short: "Website chuẩn SEO & Google 360 Virtual Tour",
    icon: Globe,
    Visual: MarketingVisual,
    heroTitle: "Thống trị Google Maps khu vực của bạn",
    heroSub:
      "Website chuẩn SEO, tối ưu Google Business và đặc quyền chụp Google 360 Virtual Tour. Khách tìm thấy bạn đầu tiên — và bước vào tiệm ngay trên màn hình.",
    features: [
      {
        icon: Globe,
        title: "Website chuẩn SEO",
        desc: "Trang web nhanh, đẹp, tối ưu để lên top tìm kiếm địa phương.",
      },
      {
        icon: MapPin,
        title: "Tối ưu Google Business",
        desc: "Hồ sơ doanh nghiệp chuẩn chỉnh, hiển thị nổi bật trên Maps.",
      },
      {
        icon: Camera,
        title: "Google 360 Virtual Tour",
        desc: "Khách tham quan không gian tiệm 360° ngay trên Google.",
      },
      {
        icon: Star,
        title: "Hút & quản lý đánh giá 5★",
        desc: "Quy trình xin đánh giá tự động, xây uy tín bền vững.",
      },
    ],
    steps: [
      { title: "Khảo sát & dựng web", desc: "Thiết kế web chuẩn SEO riêng cho tiệm." },
      { title: "Chụp 360 tại tiệm", desc: "Chuyên gia tới chụp Google 360 Virtual Tour." },
      { title: "Lên top & nhận khách", desc: "Hiển thị #1, khách tự tìm tới." },
    ],
    benefits: [
      "Lên top tìm kiếm địa phương",
      "Khách xem trước không gian tiệm",
      "Tăng lượng booking từ Google",
      "Hình ảnh chuyên nghiệp, sang trọng",
    ],
  },
  {
    slug: "eezyreception",
    href: "/eezyreception",
    name: "EezyReception",
    short: "Lễ tân ảo AI trực điện thoại & book lịch 24/7",
    icon: Bot,
    Visual: ReceptionVisual,
    heroTitle: "Lễ tân AI không bao giờ bỏ lỡ cuộc gọi",
    heroSub:
      "Trợ lý AI nghe gọi 24/7: trả lời giá, chốt lịch hẹn và đồng bộ khóa thẻ thợ thẳng lên bảng Turn. Không tốn thêm nhân sự, không bỏ lỡ khách.",
    features: [
      {
        icon: Bot,
        title: "Trả lời 24/7",
        desc: "Giá tiền, dịch vụ, giờ mở cửa — trả lời tức thì mọi lúc.",
      },
      {
        icon: PhoneCall,
        title: "Chốt & xác nhận lịch",
        desc: "Tự động đặt lịch hẹn và gửi xác nhận cho khách.",
      },
      {
        icon: CalendarCheck,
        title: "Đồng bộ bảng Turn",
        desc: "Khóa thẻ thợ trực tiếp lên bảng Turn, không sai sót.",
      },
      {
        icon: Languages,
        title: "Hiểu tiếng Việt & Anh",
        desc: "Giao tiếp tự nhiên với cả khách Việt lẫn khách Mỹ.",
      },
    ],
    steps: [
      { title: "Khách gọi tới", desc: "AI bắt máy ngay, kể cả ngoài giờ." },
      { title: "AI trả lời & chốt lịch", desc: "Báo giá, tư vấn và đặt hẹn." },
      { title: "Tự khóa thẻ thợ", desc: "Lịch hẹn lên thẳng bảng Turn." },
    ],
    benefits: [
      "Không bỏ lỡ khách ngoài giờ",
      "Giảm tải cho lễ tân",
      "Lịch hẹn chính xác, ít no-show",
      "Trải nghiệm chuyên nghiệp",
    ],
  },
  {
    slug: "eezysignage",
    href: "/eezysignage",
    name: "EezySignage",
    short: "Màn hình Menu kỹ thuật số & Upsell tại tiệm",
    icon: MonitorPlay,
    Visual: SignageVisual,
    heroTitle: "Màn hình Menu số bán thêm tự động",
    heroSub:
      "Menu kỹ thuật số hiện đại hiển thị dịch vụ, combo và khuyến mãi ngay tại ghế khách — tăng giá trị mỗi hóa đơn mà thợ không cần mở lời.",
    features: [
      {
        icon: MonitorPlay,
        title: "Menu kỹ thuật số",
        desc: "Hiển thị dịch vụ & giá đẹp mắt, chuyên nghiệp tại tiệm.",
      },
      {
        icon: TrendingUp,
        title: "Upsell combo tự động",
        desc: "Gợi ý combo hấp dẫn đúng lúc, tăng giá trị hóa đơn.",
      },
      {
        icon: Clock,
        title: "Cập nhật giá tức thì",
        desc: "Đổi giá, đổi khuyến mãi từ xa, hiệu lực ngay.",
      },
      {
        icon: Sparkles,
        title: "Hình ảnh dịch vụ đẹp",
        desc: "Bộ ảnh dịch vụ sang trọng, kích thích khách chọn thêm.",
      },
    ],
    steps: [
      { title: "Gắn màn hình tại tiệm", desc: "Lắp đặt màn hình ở khu vực ghế khách." },
      { title: "Cập nhật menu & combo", desc: "Thiết lập dịch vụ, giá và combo upsell." },
      { title: "Khách xem & chọn thêm", desc: "Khách tự chọn combo, hóa đơn tăng." },
    ],
    benefits: [
      "Tăng giá trị trung bình mỗi hóa đơn",
      "Giảm áp lực tư vấn cho thợ",
      "Đổi giá / khuyến mãi tức thì",
      "Hình ảnh tiệm hiện đại, cao cấp",
    ],
  },
  {
    slug: "eezypay",
    href: "/eezypay",
    name: "EezyPay",
    short: "Hệ thống máy tính tiền Clover & Merchant",
    icon: CreditCard,
    Visual: PayVisual,
    heroTitle: "Máy Clover hiện đại — phí thấp, nhận tiền Next-day",
    heroSub:
      "Hệ thống POS Clover & Merchant Services: duyệt hồ sơ nhanh, không phí ẩn, nhận tiền ngay ngày hôm sau. Nền tảng mở khóa toàn bộ ưu đãi All-In-One.",
    features: [
      {
        icon: CreditCard,
        title: "Máy Clover hiện đại",
        desc: "Thiết bị POS mạnh mẽ, dễ dùng, đầy đủ tính năng.",
      },
      {
        icon: BadgeCheck,
        title: "Duyệt hồ sơ nhanh",
        desc: "Thủ tục đơn giản, phê duyệt nhanh chóng.",
      },
      {
        icon: ShieldCheck,
        title: "Không phí ẩn",
        desc: "Biểu phí minh bạch tuyệt đối, không bất ngờ.",
      },
      {
        icon: Wallet,
        title: "Nhận tiền Next-day",
        desc: "Tiền về tài khoản ngay ngày hôm sau, dòng tiền khỏe.",
      },
    ],
    steps: [
      { title: "Đăng ký & duyệt hồ sơ", desc: "Hỗ trợ hồ sơ, duyệt nhanh gọn." },
      { title: "Lắp máy Clover", desc: "Cài đặt và đào tạo sử dụng tận nơi." },
      { title: "Nhận tiền Next-day", desc: "Giao dịch mượt, tiền về hôm sau." },
    ],
    benefits: [
      "Phí xử lý thẻ minh bạch, cạnh tranh",
      "Mở khóa MIỄN PHÍ phần mềm EezyTurn",
      "Tặng gói Google 360 trị giá $500",
      "Dòng tiền khỏe, ổn định",
    ],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
