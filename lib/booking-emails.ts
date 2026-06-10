export function bookingReceivedEmail({
  name,
  service,
  date,
  time
}:{
  name:string;
  service:string;
  date:string;
  time:string;
}){

  return `
  <div style="background:#111;padding:40px;color:#f8f5f0;font-family:Georgia,serif;">
    <h1 style="color:#C9A84C;">
      HairArtistry by Coco
    </h1>

    <p>Hi ${name},</p>

    <p>Your booking request has been received.</p>

    <p><strong>Service:</strong> ${service}</p>

    <p><strong>Date:</strong> ${date}</p>

    <p><strong>Time:</strong> ${time}</p>

    <p>Coco will confirm within 24 hours.</p>
  </div>
  `;
}

export function bookingConfirmedEmail({
  name,
  service,
  date,
  time
}:{
  name:string;
  service:string;
  date:string;
  time:string;
}){

  return `
  <div style="background:#111;padding:40px;color:#f8f5f0;font-family:Georgia,serif;">

    <h1 style="color:#C9A84C;">
      Appointment Confirmed
    </h1>

    <p>Hi ${name},</p>

    <p>Your appointment has been confirmed.</p>

    <p><strong>Service:</strong> ${service}</p>

    <p><strong>Date:</strong> ${date}</p>

    <p><strong>Time:</strong> ${time}</p>

    <p>We can't wait to see you.</p>

    <p>
      HairArtistry By Coco
    </p>

  </div>
  `;
}
