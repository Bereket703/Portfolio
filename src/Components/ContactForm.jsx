import React from "react"

function ContactForm() {
  


  return (
    <>
    <div>
        <form >
            <input type="name" placeholder="Enter your FullName"/>
            <input type="email" placeholder="Enter your E-mail"/>
            <textarea name="Suggestion or Questions" id="" cols="30" rows="10"></textarea>
            <button type="submit">Submit</button>
      </form>
    </div>
    </>
  )
}

export default ContactForm
