import { Phone, Mail, MapPin, Clock, BookOpen } from "lucide-react";

const Footer = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/62895327775665", "_blank");
  };

  return (
    <footer className="glass border-t border-white/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-primary">
                BIMBA SAWANGAN
              </span>
            </div>
            <p className="text-muted-foreground">
              Bimba yang mengembangkan potensi anak usia 3-6 tahun dengan metode
              pembelajaran yang menyenangkan dan inovatif.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-primary">Hubungi Kami</h3>
            <div className="space-y-3">
              <button
                onClick={handleWhatsApp}
                className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+62 895-3277-75665</span>
              </button>
              <a
                href="mailto:bimbaaiueosawangan@gmail.com"
                className="flex items-center space-x-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>bimbaaiueosawangan@gmail.com</span>
              </a>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>
                  Kp. Kembangsari RT.025/RW.009, Desa Sawangan, Kec. Cipeundeuy,
                  Kab. Subang
                </span>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-primary">
              Jam Operasional
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Clock className="w-5 h-5" />
                <div>
                  <p>Senin - Jumat: 08:00 - 10:30</p>
                  <p>Pendaftaran: Buka Setiap Hari</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 BIMBA SAWANGAN. Semua hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
