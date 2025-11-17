// ホームページ関連の型定義
export interface HeroData {
  title: string;
  subtitle: string;
  catchphrase?: string;
  cta_text: string;
  cta_link: string;
  background_image: string;
}

export interface StatData {
  number: number;
  unit: string;
  label: string;
}

export interface IntroductionData {
  title: string;
  description: string;
  stats: StatData[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon?: string;
  link: string;
  image: string;
}

export interface ServicesData {
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface StoreInfo {
  id: string;
  name: string;
  address: string;
  tel: string;
  image: string;
  link: string;
}

export interface StoresData {
  title: string;
  subtitle: string;
  cta_text: string;
  cta_link: string;
  featured_stores: StoreInfo[];
}

export interface NewsItem {
  date: string;
  category: string;
  title: string;
  link: string;
}

export interface NewsData {
  title: string;
  subtitle: string;
  cta_text: string;
  cta_link: string;
  recent_news: NewsItem[];
}

export interface RecruitData {
  title: string;
  description: string;
  catchphrase?: string;
  cta_text: string;
  cta_link: string;
  background_image?: string;
}

export interface CTAButton {
  text: string;
  link: string;
}

export interface PhoneInfo {
  label: string;
  number: string;
  note?: string;
}

export interface CTAData {
  title: string;
  description: string;
  primary_cta: CTAButton;
  secondary_cta: CTAButton;
  phone: PhoneInfo;
}

export interface HomepageData {
  page_title: string;
  meta_description: string;
  hero: HeroData;
  introduction: IntroductionData;
  services: ServicesData;
  stores: StoresData;
  news: NewsData;
  recruit: RecruitData;
  cta: CTAData;
}

// 店舗関連の型定義
export interface StoreDetailData {
  id: string;
  name: string;
  address: string;
  tel: string;
  fax?: string;
  email?: string;
  hours?: string;
  holiday?: string;
  image: string;
  description?: string;
  staff?: StaffMember[];
}

export interface StaffMember {
  name: string;
  position: string;
  image?: string;
  message?: string;
}

// サービス関連の型定義
export interface ServiceDetailData {
  id: string;
  title: string;
  description: string;
  sections?: ServiceSection[];
}

export interface ServiceSection {
  title: string;
  content: string;
  image?: string;
}

// 会社案内関連の型定義
export interface CompanyData {
  title: string;
  description: string;
  sections?: CompanySection[];
}

export interface CompanySection {
  title: string;
  content: string;
}

// 採用関連の型定義
export interface RecruitDetailData {
  title: string;
  description: string;
  positions?: Position[];
}

export interface Position {
  id: string;
  title: string;
  department: string;
  description: string;
  requirements?: string[];
}

// ニュース・イベント関連の型定義
export interface EventData {
  title: string;
  description: string;
  events?: EventItem[];
}

export interface EventItem {
  date: string;
  title: string;
  description: string;
  location?: string;
  link?: string;
}

// お問い合わせ関連の型定義
export interface ContactData {
  title: string;
  description: string;
  form_fields?: FormField[];
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required?: boolean;
  options?: string[];
}

