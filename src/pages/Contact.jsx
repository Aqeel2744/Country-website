
const Contact = () => {
  const handleFormSubmit = (formData) => {
    const Data = Object.fromEntries(formData.entries());
    console.log(Data);
  }
  return (
    <>
      <section className='section-container' >

        <h2 className='contact-title'>Contact Us</h2>

        <div className="contact-container">

          <form action={handleFormSubmit}>

            <input
              type="text"
              name='username'
              placeholder='Enter your name'
              required
              autoCapitalize='off'
            />
            <input
              type="email"
              name='email'
              placeholder='Enter your email'
              required
              autoCapitalize='off'
            />
            <textarea name="message" id="form-message" rows={10} required autoComplete='off' placeholder='Enter your message'></textarea>
            <button type='submit'>send</button>

          </form>

        </div>

      </section>
    </>
  )
}

export default Contact