"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  PhoneCall, MapPin, Mail, Phone, Clock, 
  Send, CheckCircle2, AlertCircle, Loader2, Info, LucideIcon
} from "lucide-react";
import { CONTACT_HERO, CONTACT_BLOCKS, CONTACT_INFO, FAQ_SHORT } from "@/constants/contact";
import { scaleInVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  firstName: z.string().min(2, "Le prénom est requis"),
  lastName: z.string().min(2, "Le nom est requis"),
  company: z.string().min(2, "Le nom de l'entreprise est requis"),
  email: z.string().email("Format d'email invalide"),
  message: z.string().min(10, "Veuillez détailler un peu plus votre besoin (min 10 caractères)"),
  honeypot: z.string().max(0)
});

type ContactFormValues = z.infer<typeof contactSchema>;

const IconMap: Record<string, LucideIcon> = {
  PhoneCall, MapPin, Mail, Phone, Clock
};

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  // Nouvel état pour gérer les erreurs de l'API
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Honeypot : on ignore silencieusement les bots
    if (data.honeypot) return; 

    setIsSubmitting(true);
    setApiError(null); // On réinitialise l'erreur à chaque nouvelle tentative

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        // NOUVEAU : On lit l'erreur exacte renvoyée par notre API
        const errorData = await response.json();
        console.error("Détails de l'erreur API:", errorData);
        throw new Error(errorData.error || "Erreur lors de l'envoi");
      }

      // Succès
      setIsSuccess(true);
      reset();
      
      // Remise à zéro du message de succès après 5 secondes
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Erreur de soumission:", error);
      setApiError("Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClasses = (hasError: boolean) => cn(
    "w-full px-4 py-3 rounded-xl bg-slate-900/50 border text-white outline-none transition-all duration-300 focus:ring-4",
    hasError 
      ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20" 
      : "border-white/10 focus:border-persys-blue focus:ring-persys-blue/20"
  );

  return (
    <div className="w-full flex flex-col pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* COLONNE GAUCHE */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            inherit={false}
            className="lg:col-span-5 flex flex-col gap-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-persys-blue/10 border border-persys-blue/20 text-persys-blue text-sm font-bold tracking-wide uppercase mb-6">
                Diagnostic Offert
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                {CONTACT_HERO.title}
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed">
                {CONTACT_HERO.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {CONTACT_BLOCKS.map((block, idx) => {
                const IconComponent = IconMap[block.icon] || PhoneCall;
                return (
                  <div key={idx} className="glass-card rounded-2xl p-6 border border-white/5 flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0">
                      <IconComponent className="w-6 h-6 text-persys-blue" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-1">{block.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{block.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-4 pt-6 border-t border-white/5">
              {CONTACT_INFO.map((info, idx) => {
                const IconComponent = IconMap[info.icon] || Mail;
                return (
                  <div key={idx} className="flex items-center gap-4 text-slate-300">
                    <IconComponent className="w-5 h-5 text-slate-500" />
                    <span className="font-medium">{info.value}</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                <Info className="w-4 h-4" /> Questions fréquentes
              </h4>
              <div className="flex flex-col gap-4">
                {FAQ_SHORT.map((faq, idx) => (
                  <div key={idx}>
                    <p className="text-sm text-white font-medium mb-1">{faq.question}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* COLONNE DROITE : Formulaire */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            inherit={false}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-persys-blue/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              {isSuccess ? (
                <motion.div 
                  variants={scaleInVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col items-center justify-center text-center h-full min-h-[400px] py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Demande transmise avec succès !</h3>
                  <p className="text-slate-400 max-w-md">
                    Merci pour votre confiance. Un expert Persys Solutions va analyser votre besoin et vous recontactera d'ici 24 heures.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 relative z-10">
                  <input type="text" {...register("honeypot")} className="hidden" aria-hidden="true" tabIndex={-1} />

                  {/* Message d'erreur de l'API (s'affiche uniquement en cas de problème réseau ou Brevo) */}
                  {apiError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {apiError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-slate-300">Prénom *</label>
                      <input 
                        id="firstName"
                        type="text" 
                        {...register("firstName")}
                        className={getInputClasses(!!errors.firstName)}
                        placeholder="Jean"
                      />
                      {errors.firstName && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.firstName.message}</span>}
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-slate-300">Nom *</label>
                      <input 
                        id="lastName"
                        type="text" 
                        {...register("lastName")}
                        className={getInputClasses(!!errors.lastName)}
                        placeholder="Dupont"
                      />
                      {errors.lastName && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.lastName.message}</span>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className="text-sm font-medium text-slate-300">Entreprise *</label>
                    <input 
                      id="company"
                      type="text" 
                      {...register("company")}
                      className={getInputClasses(!!errors.company)}
                      placeholder="Votre Société"
                    />
                    {errors.company && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.company.message}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-300">Email professionnel *</label>
                    <input 
                      id="email"
                      type="email" 
                      {...register("email")}
                      className={getInputClasses(!!errors.email)}
                      placeholder="jean.dupont@entreprise.com"
                    />
                    {errors.email && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.email.message}</span>}
                  </div>

                  <div className="flex flex-col gap-2 mb-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-300">Votre besoin technique *</label>
                    <textarea 
                      id="message"
                      {...register("message")}
                      rows={4}
                      className={cn(getInputClasses(!!errors.message), "resize-none")}
                      placeholder="Décrivez brièvement votre infrastructure actuelle ou votre projet..."
                    />
                    {errors.message && <span className="text-xs text-red-400 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.message.message}</span>}
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting || isSuccess}
                    className={cn(
                      "w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg",
                      isSuccess 
                        ? "bg-emerald-500 text-white shadow-emerald-500/25" 
                        : "bg-persys-blue hover:bg-blue-500 text-white shadow-persys-blue/25 hover:-translate-y-1",
                      "disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:opacity-70"
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Transmission en cours...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        Message envoyé !
                      </>
                    ) : (
                      <>
                        Envoyer la demande
                        <Send className="w-5 h-5 ml-1" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-center text-slate-500 mt-2">
                    Vos données sont sécurisées et ne seront jamais revendues.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}