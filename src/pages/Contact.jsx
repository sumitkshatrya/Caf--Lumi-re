import { Clock, MapPin, Phone } from 'lucide-react'

const contactEmail = 'hello@cafelumiere.example'

export default function Contact() {
  function submit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Cafe Lumiere message from ${formData.get('name')}`
    const body = `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <header className="mb-12 text-center">
        <p className="font-semibold uppercase tracking-widest text-[#6b4423]">Come say hello</p>
        <h1 className="mt-3 font-serif text-5xl font-bold">We’d love to hear from you</h1>
      </header>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl font-bold">Find your way here</h2>
          <div className="mt-7 space-y-6 text-[#705b50]">
            <p className="flex gap-3"><MapPin className="shrink-0 text-[#6b4423]" /><span>24 Garden Lane<br />Your neighborhood, CA 90210</span></p>
            <p className="flex gap-3"><Phone className="shrink-0 text-[#6b4423]" /><a href="tel:+15550148226">(555) 014-8226</a></p>
            <p className="flex gap-3"><Clock className="shrink-0 text-[#6b4423]" /><span>Mon–Fri: 7am–5pm<br />Sat–Sun: 8am–4pm</span></p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl bg-[#efe4d1] p-8">
            <p className="font-serif text-2xl font-bold">A table is waiting</p>
            <p className="mt-2 text-[#705b50]">Drop by for a coffee, a bite, or just a moment to yourself.</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="font-serif text-2xl font-bold">Send us a note</h2>
          <label className="block text-sm font-semibold">Your name<input required name="name" autoComplete="name" className="mt-2 w-full rounded-lg border border-[#d8cbbb] px-4 py-3 outline-none focus:border-[#6b4423]" /></label>
          <label className="block text-sm font-semibold">Email address<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-lg border border-[#d8cbbb] px-4 py-3 outline-none focus:border-[#6b4423]" /></label>
          <label className="block text-sm font-semibold">Message<textarea required name="message" rows="5" className="mt-2 w-full resize-y rounded-lg border border-[#d8cbbb] px-4 py-3 outline-none focus:border-[#6b4423]" /></label>
          <button type="submit" className="rounded-full bg-[#6b4423] px-6 py-3 font-semibold text-white hover:bg-[#4b2e18]">Send message</button>
          <p className="text-sm text-[#705b50]">This opens your email app with your message ready to send.</p>
        </form>
      </div>
    </section>
  )
}
