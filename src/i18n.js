import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        mentorship: "Mentorship",
        training: "Training",
        jobs: "Job Opportunities",
        community: "Community",
        admin: "Admin",
      },
      dashboard: {
        title: "Welcome to Parity Pathways",
        subtitle: "Your flexible career support center."
      },
      admin: {
        title: "Admin Dashboard",
        overview: "Platform Overview",
        totalUsers: "Total Users",
        activeMentors: "Active Mentors",
        jobsPosted: "Jobs Posted",
        recentActivity: "Recent Activity",
        users: "Users",
        action: "Action",
        date: "Date"
      }
    }
  },
  id: {
    translation: {
      nav: {
        home: "Beranda",
        mentorship: "Mentoring",
        training: "Pelatihan",
        jobs: "Peluang Kerja",
        community: "Komunitas",
        admin: "Admin",
      },
      dashboard: {
        title: "Selamat datang di Parity Pathways",
        subtitle: "Pusat dukungan karir fleksibel Anda."
      },
      admin: {
        title: "Dasbor Admin",
        overview: "Ringkasan Platform",
        totalUsers: "Total Pengguna",
        activeMentors: "Mentor Aktif",
        jobsPosted: "Pekerjaan Diposting",
        recentActivity: "Aktivitas Terbaru",
        users: "Pengguna",
        action: "Aksi",
        date: "Tanggal"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
