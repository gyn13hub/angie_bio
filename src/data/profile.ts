export interface SocialLink {
  label: string;
  icon: string;
  href: string;
}

export interface Milestone {
  stage: string;
  title: string;
  desc: string;
  current?: boolean;
}

export interface HomelabService {
  name: string;
  category: string;
  desc: string;
  icon: string;
}

export const profile = {
  fullName: "Hữu Nguyên",
  nickname: "gyn13",
  role: "Kỹ sư tại Nhật · Self-hoster",
  avatar: "/myself.jpg",
  headlineLead: "Người chơi server,",
  headlineHighlight: "bị server chơi.",
  bio: "Hiện đang làm kỹ sư tại Nhật Bản. Ngoài giờ làm thích dựng homelab, tự vận hành các dịch vụ cá nhân — và thỉnh thoảng hồi hộp nhìn thanh cập nhật BIOS ở 90%.",
  siteTitle: "gyn13 — Hữu Nguyên",
  siteDescription:
    "Portfolio tối giản của Hữu Nguyên (gyn13) — kỹ sư tại Nhật Bản và người đam mê homelab, self-hosting.",
};

export const socials: SocialLink[] = [
  {
    label: "Facebook",
    icon: "ri-facebook-fill",
    href: "https://www.facebook.com/nguyen13real",
  },
  {
    label: "LinkedIn",
    icon: "ri-linkedin-box-fill",
    href: "https://www.linkedin.com/in/huu-nguyen-5028713b0",
  },
  {
    label: "Discord",
    icon: "ri-discord-fill",
    href: "https://discord.com/invite/5vVV9qHtJ8",
  },
  {
    label: "LINE",
    icon: "ri-line-fill",
    href: "https://line.me/ti/p/bm_NantMaT",
  },
];

export const facts = [
  { label: "Kinh nghiệm sống", value: "24+ năm" },
  { label: "Bằng lái 2 bánh", value: "125cc" },
  { label: "Trình độ văn hóa", value: "12/12" },
];

export const milestones: Milestone[] = [
  {
    stage: "Hiện tại",
    title: "Kỹ sư tại Nhật Bản",
    desc: "Phát triển dự án cho doanh nghiệp Nhật và tiếp tục mở rộng hệ thống homelab cá nhân.",
    current: true,
  },
  {
    stage: "THPT",
    title: "Nghiên cứu khoa học & Sáng tạo kỹ thuật",
    desc: "Tham gia các đề tài nghiên cứu khoa học cấp tỉnh và sân chơi sáng tạo kỹ thuật.",
  },
  {
    stage: "THCS",
    title: "Học sinh giỏi Tin học & Hóa học",
    desc: "Bắt đầu làm quen với tư duy thuật toán, lập trình và khoa học tự nhiên.",
  },
  {
    stage: "Tiểu học",
    title: "Học sinh giỏi Toán, Văn & Cờ vua",
    desc: "Những bước khởi đầu đầu tiên với tư duy logic và chiến thuật.",
  },
];

export const homelabServices: HomelabService[] = [
  {
    name: "Nextcloud",
    category: "Cloud",
    desc: "Không gian lưu trữ và đồng bộ dữ liệu cá nhân self-hosted.",
    icon: "https://cdn.simpleicons.org/nextcloud/0082C9",
  },
  {
    name: "Vaultwarden",
    category: "Security",
    desc: "Két sắt quản lý mật khẩu và khóa bảo mật riêng tư.",
    icon: "https://cdn.simpleicons.org/bitwarden/175DDC",
  },
  {
    name: "AdGuard Home",
    category: "DNS",
    desc: "Chặn quảng cáo, mã độc và tên miền lừa đảo toàn mạng Wi-Fi.",
    icon: "https://cdn.simpleicons.org/adguard/68BC71",
  },
  {
    name: "Home Assistant",
    category: "IoT",
    desc: "Trung tâm tự động hóa và điều khiển các thiết bị thông minh trong nhà.",
    icon: "https://cdn.simpleicons.org/homeassistant/41BDF5",
  },
];

export const easterEgg = {
  label: "self-destruct",
  href: "/self-destruct",
};
