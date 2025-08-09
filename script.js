function scrollToAbout(){
    document.getElementById('about'),scrollIntoView({behavior:'smooth'});


}
function scrollToProjects(){
    document.getElementById('projects').scrollIntoView({behavior:'smooth'});
}

document.getElementById('forms').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting normally

    // Get the form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const Message = document.getElementsById('Message').value;

    // A simple validation
   
if (!name || !email || !message) {
  alert('Please fill in all fields.');
  return;
}

    // You would typically send this data to a server using fetch() or an AJAX request.
    // For this example, we'll just log it to the console and show an alert.
    console.log('Form Submitted!');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', Message);

    alert('Thank you for your message, we will get back to you shortly!');

    // Clear the form after submission
    document.getElementById('forms').reset();
});

 window.addEventListener('DOMContentLoaded',()=>
{
    const bars=document.querySelectorAll('.skill-fill');

    bars.forEach(bar=>{
        const percent=bar.getAttribute('data-percent');
        bar.style.width=percent+'%'
    });
});
// well done
