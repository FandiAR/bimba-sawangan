import {
  Clock,
  Users,
  BookOpen,
  Palette,
  Music,
  Play,
  Star,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Programs = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/62895327775665", "_blank");
  };

  const programs = [
    {
      name: "Free Class",
      age: "Seminggu 1x",
      duration: "2 jam/hari",
      capacity: "Semua Kelas",
      price: "Gratis",
      description:
        "Free Class adalah kelas gratis dari Bimba Sawangan untuk para murid Bimba Sawangan yang diadakan setiap hari Jum'at dimana didalam kelas ini anak-anak akan melakukan senam pagi, belajar membaca Iqro', hafalan surat-surat pendek, hafalan do'a harian, dan belajar bahasa Inggris dasar.",
      features: [
        "Fun Learning",
        "Small Step System",
        "Ruang Kelas AC",
        "Outdoor Learning",
      ],
      schedule: ["Jumat: 08:00 - 10:00"],
    },
    {
      name: "Standard 3",
      age: "Seminggu 3x",
      duration: "1 jam/hari",
      capacity: "1 Guru 4 Anak",
      price: "Rp 210.000/bulan",
      description: "",
      features: [
        "Fun Learning",
        "Small Step System",
        "Ruang Kelas AC",
        "1 Kelas Max. 4 Anak",
      ],
      schedule: ["Senin - Jumat: 08:00 - 11:00"],
    },
    {
      name: "Standard 4",
      age: "Seminggu 4x",
      duration: "1 jam/hari",
      capacity: "1 Guru 4 Anak",
      price: "Rp 260.000/bulan",
      description: "",
      features: [
        "Fun Learning",
        "Small Step System",
        "Ruang Kelas AC",
        "1 Kelas Max. 4 Anak",
      ],
      schedule: ["Senin - Jumat: 08:00 - 11:00"],
    },
    {
      name: "Standard 5",
      age: "Seminggu 5x",
      duration: "1 jam/hari",
      capacity: "1 Guru 4 Anak",
      price: "Rp 310.000/bulan",
      description: "",
      features: [
        "Fun Learning",
        "Small Step System",
        "Ruang Kelas AC",
        "1 Kelas Max. 4 Anak",
      ],
      schedule: ["Senin - Jumat: 08:00 - 11:00"],
    },
  ];

  const extraCurricular = [
    {
      name: "Senam Pagi",
      icon: Play,
      description:
        "Anak-anak diajak untuk berolahraga ringan melalui senam pagi yang ceria.",
      schedule: "Senin - Jum'at 08:00-11:00",
    },
    {
      name: "Baca Iqro'",
      icon: BookOpen,
      description:
        "Anak-anak akan belajar membaca Iqro' dengan metode yang menyenangkan dan mudah dipahami.",
      schedule: "Senin - Jum'at 08:00-11:00",
    },
    {
      name: "Hafalan Do'a & Surat Pendek",
      icon: BookOpen,
      description:
        "Anak-anak diajarkan hafalan do'a-do'a harian dan surat-surat pendek dari Al-Qur'an.",
      schedule: "Senin - Jum'at 08:00-11:00",
    },
    {
      name: "Basic English Class",
      icon: CheckCircle,
      description:
        "Anak-anak dikenalkan dengan kosakata dan kalimat dasar dalam bahasa Inggris melalui permainan.",
      schedule: "Jum'at 08:00-10:00",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Program Pendidikan
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Program pembelajaran yang disesuaikan dengan tahap perkembangan
              anak usia 3-6 tahun untuk mengoptimalkan potensi setiap anak.
            </p>
          </div>
        </div>
      </section>

      {/* Main Programs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Program Utama
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Pilih program yang sesuai dengan usia dan kebutuhan perkembangan
              si kecil
            </p>
          </div>

          <div className="space-y-12">
            {programs.map((program, index) => (
              <div
                key={program.name}
                className={`glass rounded-3xl p-8 md:p-12 hover:scale-[1.02] transition-all duration-300 ${
                  index % 2 === 1 ? "lg:ml-12" : "lg:mr-12"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full mb-6">
                      <Users className="w-4 h-4" />
                      <span className="font-medium">{program.age}</span>
                    </div>

                    <h3 className="text-3xl font-bold text-primary mb-4">
                      {program.name}
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      {program.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Users className="w-5 h-5 text-primary" />
                        <span>{program.capacity}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-secondary font-semibold">
                        <span>{program.price}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleWhatsApp}
                      className="btn-glass btn-primary"
                    >
                      Daftar Program Ini
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xl font-semibold text-primary mb-4">
                        Fasilitas Program:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {program.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center space-x-2"
                          >
                            <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                            <span className="text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-primary mb-4">
                        Jadwal:
                      </h4>
                      <div className="space-y-2">
                        {program.schedule.map((schedule, scheduleIndex) => (
                          <div
                            key={scheduleIndex}
                            className="flex items-center space-x-2"
                          >
                            <Clock className="w-4 h-4 text-accent" />
                            <span className="text-muted-foreground">
                              {schedule}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Curricular */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Free Class Bimba Sawangan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Kelas tambahan dari Bimba Sawangan untuk menambah pengetahuan dan
              kemampuan anak dalam berbagai bidang
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {extraCurricular.map((activity, index) => (
              <div
                key={activity.name}
                className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-accent to-secondary flex items-center justify-center">
                  <activity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {activity.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {activity.description}
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary font-medium">
                  <Clock className="w-4 h-4" />
                  <span>{activity.schedule}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Materi Bimba Sawangan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Materi pembelajaran yang inovatif dan terbukti efektif
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Modul Baca",
                description:
                  "Pembelajaran membaca dengan metode unik yang menumbuhkan minat baca anak secara bertahap, tanpa paksaan, melalui pendekatan bermain yang menyenangkan",
                icon: BookOpen,
              },
              {
                title: "Modul Tulis",
                description:
                  "Kegiatan menulis yang bertujuan menumbuhkan minat menulis anak, mulai dari menyalin huruf, kata, hingga mampu menulis mandiri dengan rasa percaya diri",
                icon: BookOpen,
              },
              {
                title: "Modul Dikte",
                description:
                  "Latihan mendengarkan dan menuliskan kembali kata/kalimat sederhana untuk melatih konsentrasi, daya ingat, serta kemandirian anak dalam proses belajar",
                icon: Star,
              },
              {
                title: "Modul Matematika",
                description:
                  "Pengenalan angka dan berhitung dengan cara menyenangkan agar anak memiliki minat belajar matematika sejak dini, bukan sekadar kemampuan hafalan",
                icon: Users,
              },
              {
                title: "Modul Huruf Sambung",
                description:
                  "Pembelajaran menulis huruf sambung secara bertahap untuk melatih keterampilan motorik halus, kerapian, serta minat dalam menulis kreatif",
                icon: CheckCircle,
              },
              {
                title: "Modul Mewarnai",
                description:
                  "Kegiatan mewarnai yang dirancang untuk menumbuhkan kreativitas, imajinasi, dan karakter positif anak melalui kegiatan ekspresif dan menyenangkan",
                icon: Palette,
              },
            ].map((method, index) => (
              <div
                key={method.title}
                className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <method.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {method.title}
                </h3>
                <p className="text-muted-foreground">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Daftarkan Si Kecil Sekarang!
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Hubungi kami untuk konsultasi gratis dan informasi lebih lanjut
              tentang program yang sesuai untuk anak Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsApp}
                className="btn-glass btn-primary text-lg px-8 py-4"
              >
                Konsultasi via WhatsApp
              </button>
              <a
                href="mailto:bimbaaiueosawangan@gmail.com"
                className="btn-glass btn-secondary text-lg px-8 py-4"
              >
                Email Kami
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Programs;
