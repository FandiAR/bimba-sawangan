import {
  ArrowRight,
  Users,
  BookOpen,
  Trophy,
  Heart,
  Star,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/62895327775665", "_blank");
  };

  const features = [
    {
      icon: Users,
      title: "Kelas Kecil & Personal",
      description:
        "Setiap kelompok belajar terdiri dari maksimal 4 anak sehingga pendidik dapat memberikan bimbingan individual sesuai dengan minat dan kemampuan masing-masing",
    },
    {
      icon: BookOpen,
      title: "Kurikulum Minat Belajar",
      description:
        "Metode pembelajaran dirancang untuk menumbuhkan minat baca, tulis, dan berhitung, bukan sekadar bisa, agar anak belajar dengan senang dan tanpa paksaan",
    },
    {
      icon: Trophy,
      title: "Prestasi Tumbuh Alami",
      description:
        "Anak berkembang secara bertahap dan konsisten sesuai potensinya, sehingga lebih percaya diri dan siap menghadapi jenjang pendidikan berikutnya",
    },
    {
      icon: Heart,
      title: "Lingkungan Nyaman & Menyenangkan",
      description:
        "Suasana belajar dibuat hangat, ceria, dan penuh kasih sayang, sehingga anak merasa aman dan termotivasi untuk terus belajar dengan gembira",
    },
  ];

  const programs = [
    {
      name: "Standard 3",
      description: "Kelas seminggu 3 kali",
      duration: "1 jam/hari",
    },
    {
      name: "Standard 4",
      description: "Kelas seminggu 4 kali",
      duration: "1 jam/hari",
    },
    {
      name: "Standard 5",
      description: "Kelas seminggu 5 kali",
      duration: "1 jam/hari",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImage}
            alt="BIMBA SAWANGAN - Tempat Belajar Terbaik untuk Anak"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass rounded-3xl p-8 md:p-12 animate-float">
            <div className="flex items-center justify-center space-x-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-6 h-6 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
              BIMBA SAWANGAN
              <span className="block text-2xl md:text-3xl text-secondary mt-2">
                Cipeundeuy, Subang
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Tempat terbaik untuk mengembangkan potensi anak usia 3-6 tahun
              dengan pembelajaran yang menyenangkan dan inovatif
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsApp}
                className="btn-glass btn-primary flex items-center justify-center space-x-2 text-lg px-8 py-4"
              >
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                to="/programs"
                className="btn-glass btn-secondary flex items-center justify-center space-x-2 text-lg px-8 py-4"
              >
                <Play className="w-5 h-5" />
                <span>Lihat Program</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Mengapa Memilih BIMBA SAWANGAN?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Kami berkomitmen memberikan pendidikan terbaik dengan fasilitas
              modern dan tenaga pendidik berpengalaman
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Program Pendidikan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Program pembelajaran yang disesuaikan dengan tahap perkembangan
              anak
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={program.name}
                className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold text-primary mb-4">
                  {program.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {program.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-secondary">
                    {program.duration}
                  </span>
                  <Link
                    to="/programs"
                    className="text-primary hover:text-primary-dark transition-colors"
                  >
                    Selengkapnya →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/programs"
              className="btn-glass btn-primary text-lg px-8 py-4"
            >
              Lihat Semua Program
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Bergabunglah dengan Keluarga Besar BIMBA SAWANGAN
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Konsultasi gratis untuk mengetahui program terbaik untuk si kecil
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsApp}
                className="btn-glass btn-primary text-lg px-8 py-4"
              >
                Konsultasi via WhatsApp
              </button>
              <Link
                to="/contact"
                className="btn-glass btn-secondary text-lg px-8 py-4"
              >
                Kunjungi Sekolah
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
