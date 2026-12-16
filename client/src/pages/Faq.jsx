const questions = [
  {
    q: "How do I find a blood donor?",
    a: "Use the search bar on the home page. Choose the blood type you need and your city, then press Search. The Available donors list shows matching donors. Press Call or WhatsApp on a card to contact them directly."
  },
  {
    q: "How do I become a donor?",
    a: "Open Become a donor and fill in the form with your details, your last donation date and your consent. Our admin reviews every application before it appears on the website."
  },
  {
    q: "Why is my application not showing on the website yet?",
    a: "Every application is reviewed by our admin first, to check the details. Once it is approved, you will appear in the donor list. If you do not appear after some time, please contact us."
  },
  {
    q: "Is my phone number safe?",
    a: "Your phone number is never shown in the donor list. It is only revealed when someone presses Call or WhatsApp on your card. Your age, weight and health answers can only be seen by our admin team."
  },
  {
    q: "What does Available again mean on a donor card?",
    a: "Donors need time to recover between donations. After a donation, a donor is shown as available again 90 days later. Availability may change, so please confirm with the donor when you contact them."
  },
  {
    q: "What should I do in an emergency?",
    a: "Send an emergency request with the patient name, blood type, number of bottles and hospital, and our team will see it. We cannot guarantee that a donor will be available, so also contact the hospital or a blood bank directly."
  }
];

export default function Faq() {
  return (
    <div className="w page narrow-text">
      <h1>Frequently asked questions</h1>
      <div className="faq">
        {questions.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}