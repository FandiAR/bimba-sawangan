import { Users, Award, Heart, Target, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Kasih Sayang",
      description: "Dasar utama pembelajaran agar anak merasa aman dan gembira",
    },
    {
      icon: Target,
      title: "Minat Belajar",
      description: "Menumbuhkan minat baca, tulis, dan berhitung sejak dini",
    },
    {
      icon: Users,
      title: "Kemandirian",
      description: "Membiasakan anak berani, mandiri, dan percaya diri",
    },
    {
      icon: Award,
      title: "Kualitas & Konsistensi",
      description:
        "Pembelajaran konsisten dan bermutu untuk fondasi masa depan",
    },
  ];

  const team = [
    {
      name: "Dika Fahmi Alfiani, S.Pd.I",
      role: "Kepala Unit",
      experience: "",
      qualification: "",
    },
    {
      name: "Dewi Arimbi, S.Pd.I",
      role: "Asisten Kepala Unit",
      experience: "",
      qualification: "",
    },
    {
      name: "Rantika Sari",
      role: "Motivator",
      experience: "",
      qualification: "",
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
              Tentang BIMBA SAWANGAN
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Kami berkomitmen mengembangkan potensi anak-anak Indonesia melalui
              pendidikan yang berkualitas, inovatif, dan penuh kasih sayang.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="glass rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-primary mb-6">
                Visi Kami
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Menjadi lembaga pendidikan anak usia dini terdepan yang
                menghasilkan generasi cerdas, berkarakter, dan siap menghadapi
                tantangan masa depan dengan landasan nilai-nilai Islami dan
                kearifan lokal.
              </p>
            </div>

            <div className="glass rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-primary mb-6">
                Misi Kami
              </h2>
              <ul className="space-y-4 text-lg text-muted-foreground">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                  <span>
                    Memberikan pendidikan berkualitas tinggi sesuai tahap
                    perkembangan anak
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                  <span>
                    Mengembangkan potensi akademik dan non-akademik secara
                    seimbang
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                  <span>
                    Membangun karakter anak yang berakhlak mulia dan mandiri
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                  <span>
                    Menciptakan lingkungan pembelajaran yang aman dan
                    menyenangkan
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Nilai-nilai fundamental yang menjadi dasar dalam setiap aspek
              pendidikan di BIMBA AIUEO
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-secondary to-accent flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Tim Pendidik Profesional
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Guru-guru berpengalaman dan berkompeten yang siap mengembangkan
              potensi si kecil
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {member.name}
                </h3>
                <p className="text-secondary font-medium mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-1">
                  {member.experience}
                </p>
                <p className="text-sm text-muted-foreground">
                  {member.qualification}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Fasilitas Lengkap
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fasilitas modern dan aman untuk mendukung proses pembelajaran yang
              optimal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Ruang Kelas Ber-AC",
              "Playground Indoor",
              "Area Bermain Outdoor",
              "Kantin Sehat",
              "Toilet Ramah Anak",
              "Area Parkir Luas",
            ].map((facility, index) => (
              <div
                key={facility}
                className="glass rounded-xl p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <h3 className="font-semibold text-primary">{facility}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <MapPin className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Lokasi Strategis
            </h2>
            <p className="text-xl text-muted-foreground mb-6">
              Berlokasi di Sawangan, Cipeundeuy dengan akses mudah dari berbagai
              wilayah
            </p>
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Clock className="w-5 h-5" />
              <span>
                hanya beberapa menit dari jalan provinsi, kantor desa, dan
                kawasan industri
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
