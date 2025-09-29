import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  User,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Form validation schema
const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Nama harus minimal 2 karakter" })
    .max(100, { message: "Nama maksimal 100 karakter" }),
  phone: z
    .string()
    .trim()
    .min(10, { message: "Nomor HP minimal 10 digit" })
    .max(15, { message: "Nomor HP maksimal 15 digit" })
    .regex(/^[0-9+\-\s]+$/, { message: "Nomor HP hanya boleh berisi angka" }),
  email: z
    .string()
    .trim()
    .email({ message: "Format email tidak valid" })
    .max(255, { message: "Email maksimal 255 karakter" })
    .optional()
    .or(z.literal("")),
  childName: z
    .string()
    .trim()
    .min(2, { message: "Nama anak harus minimal 2 karakter" })
    .max(100, { message: "Nama anak maksimal 100 karakter" }),
  childAge: z.string().min(1, { message: "Pilih usia anak" }),
  program: z.string().min(1, { message: "Pilih program yang diminati" }),
  message: z
    .string()
    .trim()
    .max(1000, { message: "Pesan maksimal 1000 karakter" })
    .optional()
    .or(z.literal("")),
});

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    childName: "",
    childAge: "",
    program: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { toast } = useToast();

  const handleWhatsApp = () => {
    window.open("https://wa.me/62895327775665", "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form data
    try {
      const validatedData = contactSchema.parse(formData);
      setErrors({});

      // Create WhatsApp message with clean text
      const message = `Halo BIMBA SAWANGAN!

Saya tertarik untuk mendaftarkan anak saya:

👤 Nama Orang Tua: ${validatedData.name}
📞 No. HP: ${validatedData.phone}
📧 Email: ${validatedData.email || "Tidak diisi"}

👶 Nama Anak: ${validatedData.childName}
🎂 Usia Anak: ${validatedData.childAge} tahun
📚 Program Diminati: ${validatedData.program}

💬 Pesan: ${validatedData.message || "Tidak ada pesan tambahan"}

Mohon informasi lebih lanjut. Terima kasih!`;

      const encodedMessage = encodeURIComponent(message);

      // Try to open WhatsApp
      try {
        window.open(
          `https://wa.me/62895327775665?text=${encodedMessage}`,
          "_blank"
        );

        toast({
          title: "Formulir Berhasil Diproses!",
          description:
            "Anda akan dialihkan ke WhatsApp. Jika tidak terbuka otomatis, silakan copy pesan dan kirim manual ke +62 895-3277-75665",
        });

        // Reset form after successful submission
        setFormData({
          name: "",
          phone: "",
          email: "",
          childName: "",
          childAge: "",
          program: "",
          message: "",
        });
      } catch (whatsappError) {
        toast({
          title: "WhatsApp tidak dapat dibuka",
          description:
            "Silakan hubungi kami langsung di +62 895-3277-75665 atau email ke bimbaaiueosawangan@gmail.com",
          variant: "destructive",
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((issue) => {
          if (issue.path[0]) {
            newErrors[issue.path[0] as string] = issue.message;
          }
        });
        setErrors(newErrors);

        toast({
          title: "Mohon Periksa Formulir",
          description: "Ada beberapa data yang perlu diperbaiki",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon & WhatsApp",
      content: "+62 895-3277-75665",
      action: handleWhatsApp,
      description: "Hubungi kami via WhatsApp untuk respon cepat",
    },
    {
      icon: Mail,
      title: "Email",
      content: "bimbaaiueosawangan@gmail.com",
      action: () => window.open("mailto:bimbaaiueosawangan@gmail.com"),
      description: "Kirim email untuk informasi detail",
    },
    {
      icon: MapPin,
      title: "Alamat",
      content:
        "Kp. Kembangsari RT.025/RW.009, Desa Sawangan, Kec. Cipeundeuy, Kab. Subang",
      action: () =>
        window.open(
          "https://maps.google.com/?q=Kembangsari+Sawangan+Cipeundeuy+Subang"
        ),
      description: "Lokasi strategis mudah dijangkau",
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Senin - Jumat: 08:00 - 10:30",
      action: null,
      description: "Pendaftaran: Buka Setiap Hari",
    },
  ];

  const programs = ["Standard 3", "Standard 4", "Standard 5"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Hubungi Kami
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Kami siap membantu Anda memberikan pendidikan terbaik untuk si
              kecil. Hubungi kami untuk konsultasi gratis!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={info.title}
                className={`glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 ${
                  info.action ? "cursor-pointer" : ""
                }`}
                onClick={info.action || undefined}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {info.title}
                </h3>
                <p className="text-sm font-medium text-foreground mb-2">
                  {info.content}
                </p>
                <p className="text-sm text-muted-foreground">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Formulir Pendaftaran
            </h2>
            <p className="text-xl text-muted-foreground">
              Isi formulir di bawah ini dan kami akan menghubungi Anda via
              WhatsApp
            </p>
          </div>

          <div className="glass rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Parent Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-primary flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span>Data Orang Tua</span>
                  </h3>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.name ? "border-destructive" : "border-border"
                      } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="Masukkan nama lengkap"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nomor HP/WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.phone ? "border-destructive" : "border-border"
                      } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="08xxxxxxxxxx"
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.email ? "border-destructive" : "border-border"
                      } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="nama@email.com"
                    />
                    {errors.email && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Child Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-primary flex items-center space-x-2">
                    <span>👶</span>
                    <span>Data Anak</span>
                  </h3>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nama Anak *
                    </label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.childName
                          ? "border-destructive"
                          : "border-border"
                      } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                      placeholder="Masukkan nama anak"
                    />
                    {errors.childName && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.childName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Usia Anak *
                    </label>
                    <select
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.childAge ? "border-destructive" : "border-border"
                      } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    >
                      <option value="">Pilih usia anak</option>
                      <option value="3">3 tahun</option>
                      <option value="4">4 tahun</option>
                      <option value="5">5 tahun</option>
                      <option value="6">6 tahun</option>
                    </select>
                    {errors.childAge && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.childAge}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Program Diminati *
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.program ? "border-destructive" : "border-border"
                      } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    >
                      <option value="">Pilih program</option>
                      {programs.map((program) => (
                        <option key={program} value={program}>
                          {program}
                        </option>
                      ))}
                    </select>
                    {errors.program && (
                      <p className="text-destructive text-sm mt-1">
                        {errors.program}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2 flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Pesan / Pertanyaan</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.message ? "border-destructive" : "border-border"
                  } bg-background/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none`}
                  placeholder="Sampaikan pertanyaan atau hal khusus yang ingin dikonsultasikan..."
                />
                {errors.message && (
                  <p className="text-destructive text-sm mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn-glass btn-primary text-lg px-8 py-4 flex items-center space-x-2 mx-auto ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  <Send className="w-5 h-5" />
                  <span>
                    {isSubmitting ? "Mengirim..." : "Kirim via WhatsApp"}
                  </span>
                </button>
                <p className="text-sm text-muted-foreground mt-4">
                  * Data akan dikirim melalui WhatsApp untuk follow-up lebih
                  lanjut. Jika WhatsApp tidak terbuka otomatis, silakan hubungi
                  kami langsung.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Aksi Cepat
            </h2>
            <p className="text-xl text-muted-foreground">
              Pilih cara yang paling nyaman untuk menghubungi kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">
                WhatsApp Langsung
              </h3>
              <p className="text-muted-foreground mb-6">
                Chat langsung untuk respon cepat
              </p>
              <button
                onClick={handleWhatsApp}
                className="btn-glass btn-primary w-full"
              >
                Chat WhatsApp
              </button>
            </div>

            <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">Email</h3>
              <p className="text-muted-foreground mb-6">
                Kirim pertanyaan detail via email
              </p>
              <a
                href="mailto:bimbaaiueosawangan@gmail.com"
                className="btn-glass btn-secondary w-full block text-center"
              >
                Kirim Email
              </a>
            </div>

            <div className="glass rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-3">
                Kunjungi Langsung
              </h3>
              <p className="text-muted-foreground mb-6">
                Datang ke sekolah untuk tour fasilitas
              </p>
              <button
                onClick={() =>
                  window.open(
                    "https://maps.google.com/?q=Kembangsari+Sawangan+Cipeundeuy+Subang"
                  )
                }
                className="btn-glass btn-secondary w-full"
              >
                Lihat Lokasi
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
