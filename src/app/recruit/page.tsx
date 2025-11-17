import { getPageData } from '@/utils/dataLoader';
import PageHero from '@/components/common/PageHero';
import MessageSection from '@/components/recruit/MessageSection';
import ValuesSection from '@/components/recruit/ValuesSection';
import InterviewSection from '@/components/recruit/InterviewSection';
import StatsSection from '@/components/recruit/StatsSection';
import PositionsSection from '@/components/recruit/PositionsSection';
import FlowSection from '@/components/recruit/FlowSection';
import CTASection from '@/components/recruit/CTASection';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';
import SendIcon from '@mui/icons-material/Send';
import InterviewIcon from '@mui/icons-material/RecordVoiceOver';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '採用情報 | タケヤ電機株式会社',
  description: '熱意を持って働ける仲間を募集しています。楽しんで仕事をするがすべての原点。',
};

export default async function RecruitPage() {
  const data = await getPageData('recruit_message.json');

  // デモ用のインタビューデータ（実際のデータに置き換えてください）
  const interviews = [
    {
      name: '佐々木 博章',
      position: '営業部',
      joinYear: '2004',
      image: '/images/recruit/interview1.jpg',
      message: '未経験から家電業界に入りましたが、先輩方が丁寧に教えてくださり、今ではお客様に喜んでいただける仕事ができています。',
    },
    {
      name: '山田 花子',
      position: '技術サービス部',
      joinYear: '2010',
      image: '/images/recruit/interview2.jpg',
      message: '電気工事士の資格を取り、お客様の家を明るくする仕事にやりがいを感じています。',
    },
  ];

  // 統計データ
  const stats = [
    { number: 70, unit: '周年', label: '創業からの年数' },
    { number: 30, unit: '名', label: '社員数' },
    { number: 4, unit: '店舗', label: '香川県内の拠点' },
    { number: 4000, unit: '名', label: '年間イベント来場者' },
  ];

  // 募集職種
  const positions = [
    {
      title: '正社員',
      description: '営業・販売、配送・工事など、お客様に直接お届けする仕事です。',
      link: '/recruit/fulltime',
      icon: <WorkIcon sx={{ fontSize: 60 }} />,
    },
    {
      title: 'パート・アルバイト',
      description: '接客・販売、配送補助など、柔軟な働き方ができる職種です。',
      link: '/recruit/parttime',
      icon: <PeopleIcon sx={{ fontSize: 60 }} />,
    },
  ];

  // 応募フロー
  const flowSteps = [
    {
      label: '応募',
      description: 'お電話またはお問い合わせフォームからご応募ください。',
      icon: <SendIcon sx={{ fontSize: 40 }} />,
    },
    {
      label: '面接',
      description: 'お話を伺いながら、お互いの希望や条件を確認させていただきます。',
      icon: <InterviewIcon sx={{ fontSize: 40 }} />,
    },
    {
      label: '内定',
      description: '採用が決まりましたら、入社日や研修スケジュールをご案内します。',
      icon: <CheckCircleIcon sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <>
      <PageHero title="熱意を込めてやろう！" subtitle="やれば熱意が湧いてくる。" />
      <MessageSection
        sections={data.message.sections}
        closing={data.message.closing}
        signature={data.message.signature}
      />
      <ValuesSection
        heart={data.desired_candidate.three_elements.heart}
        body={data.desired_candidate.three_elements.body}
        mind={data.desired_candidate.three_elements.mind}
      />
      <InterviewSection interviews={interviews} />
      <StatsSection stats={stats} />
      <PositionsSection positions={positions} />
      <FlowSection steps={flowSteps} />
      <CTASection
        title="一緒に働きませんか？"
        primaryCta={{
          text: '応募フォームへ',
          link: '/recruit/fulltime',
        }}
        secondaryCta={{
          text: 'お問い合わせ',
          link: '/contact',
        }}
        phone={{
          label: 'お電話でのお問い合わせ',
          number: '087-843-7744',
        }}
      />
    </>
  );
}

