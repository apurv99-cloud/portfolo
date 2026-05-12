import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Replace 'your-form-id' with your real Formspree form ID
  const [state, handleSubmit] = useForm("mrbopvpj");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-6 text-slate-900">
            Get In Touch
          </h2>
          <p className="text-xl text-center text-slate-600 mb-16 max-w-3xl mx-auto">
            Have a project in mind or just want to chat? I&#39;d love to hear
            from you.
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info Section */}
            <div>
              <h3 className="text-3xl font-bold mb-6 text-slate-900">
                Let's Talk
              </h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                I'm always interested in hearing about new projects and
                opportunities. Whether you have a question or just want to say
                hi, feel free to reach out.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-3 rounded-lg">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Email</h4>
                    <p className="text-slate-600">sinhaapurv99@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-3 rounded-lg">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      Location
                    </h4>
                    <p className="text-slate-600">New Delhi, India</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Form Section */}
            <div>
              {state.succeeded ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-center font-medium">
                  Message sent successfully! I'll get back to you soon.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit(e);
                  }}
                  className="space-y-6"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-slate-900 mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={state.submitting}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all disabled:bg-slate-100 disabled:cursor-not-allowed"
                      placeholder="Your name"
                    />
                    <ValidationError
                      field="name"
                      prefix="Name"
                      errors={state.errors}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-slate-900 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={state.submitting}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all disabled:bg-slate-100 disabled:cursor-not-allowed"
                      placeholder="your.email@example.com"
                    />
                    <ValidationError
                      field="email"
                      prefix="Email"
                      errors={state.errors}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-slate-900 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={state.submitting}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none transition-all resize-none disabled:bg-slate-100 disabled:cursor-not-allowed"
                      placeholder="Tell me about your project..."
                    />
                    <ValidationError
                      field="message"
                      prefix="Message"
                      errors={state.errors}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  >
                    {state.submitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
              {/* Show general errors if any */}
              {Array.isArray(state.errors) && state.errors.length > 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center font-medium mt-2">
                  {state.errors.map((err, idx) => (
                    <div key={idx}>{err.message || String(err)}</div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
