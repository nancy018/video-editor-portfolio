'use client'
export default function Contact(){
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold">Let's collaborate</h2>
      <p className="mt-2 text-sm">Available for freelance and full-time. Email: you@domain.com</p>
      <form className="mt-6 grid gap-3">
        <input placeholder="Name" className="input" />
        <input placeholder="Email" className="input" />
        <textarea placeholder="Message" className="input h-24" />
        <button className="btn">Send message</button>
      </form>
    </div>
  )
}
