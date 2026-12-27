export const API_ORIGIN = (
  import.meta.env?.VITE_BASE_URL ||
  import.meta.env?.VITE_BACKEND_URL ||
  "http://localhost:3000"
).replace(/\/+$/, "");

const BASE_URL = `${API_ORIGIN}/api`;

const parseJsonSafe = async (response) => {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {
      message: response.ok
        ? text
        : `Server returned an unexpected response (HTTP ${response.status}).`,
    };
  }
};

//-------------------------Signup API------------------//
export const signUpUser = async ({ firstname, lastname, email, password, cnfmPassword }) => {
  const response = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ firstname, lastname, email, password, cnfmPassword }),
  });
  const data = await parseJsonSafe(response);
  return { response, data };
};

//-------------------------Login API------------------//
export const loginUser = async (email, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await parseJsonSafe(response);
  return { response, data };
};

//-------------------------Request Callback API------------------//
export const requestCallback = async ({
  firstName,
  lastName,
  email,
  phone,
  whatsapp,
  city,
  experience,
  concerns,
  month,
  region,
  specialProgram,
  treks,
  call,
  slots,
}) => {
  const response = await fetch(`${BASE_URL}/auth/requestCallback`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName,
      lastName,
      email,
      phone,
      whatsapp,
      city,
      experience,
      concerns,
      month,
      region,
      specialProgram,
      treks,
      call,
      slots,
    }),
  });
  const data = await parseJsonSafe(response);
  return { response, data };
};

//-------------------------Contact Form API------------------//
export const submitContactForm = async ({ name, email, subject, message }) => {
  const response = await fetch(`${BASE_URL}/auth/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, subject, message }),
  });
  const data = await parseJsonSafe(response);
  return { response, data };
};

//----------------------Booking API Create-----------------------//
export const createBooking = async ({
  userEmail,
  trekName,
  trekDate,
  participants,
  baseCost,
  additionalItems,
  totalCost,
  isPaymentCompleted,
}) => {
  const response = await fetch(`${BASE_URL}/auth/booking`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userEmail,
      trekName,
      trekDate,
      participants,
      baseCost,
      additionalItems,
      totalCost,
      isPaymentCompleted,
    }),
  });
  const data = await parseJsonSafe(response);
  return { response, data };
};

//--------------------Update Booking Status API----------------//
export const updateBooking = async (bookingId, updateData) => {
  const response = await fetch(`${BASE_URL}/auth/booking/${encodeURIComponent(bookingId)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateData),
  });
  const data = await parseJsonSafe(response);
  return { response, data };
};

//--------------------Review APIs----------------//
export const fetchReviews = async () => {
  try {
    const response = await fetch(`${BASE_URL}/reviews`);
    const data = await parseJsonSafe(response);
    return { response, data };
  } catch (error) {
    console.error("fetchReviews error:", error);
    return { response: { ok: false }, data: null };
  }
};

export const submitReview = async ({ name, location, rating, expedition, text }) => {
  try {
    const response = await fetch(`${BASE_URL}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, location, rating, expedition, text }),
    });
    const data = await parseJsonSafe(response);
    return { response, data };
  } catch (error) {
    console.error("submitReview error:", error);
    return { response: { ok: false }, data: null };
  }
};

export const markReviewHelpful = async (reviewId) => {
  try {
    const response = await fetch(`${BASE_URL}/reviews/${encodeURIComponent(reviewId)}/helpful`, {
      method: "POST",
    });
    const data = await parseJsonSafe(response);
    return { response, data };
  } catch (error) {
    console.error("markReviewHelpful error:", error);
    return { response: { ok: false }, data: null };
  }
};

//--------------------Media Discovery APIs (Cloudinary)----------------//
export const fetchMediaByFolder = async (folder = "colway_expeditions/treks") => {
  try {
    const response = await fetch(`${BASE_URL}/media?folder=${encodeURIComponent(folder)}`);
    const data = await parseJsonSafe(response);
    return { response, data };
  } catch (error) {
    console.error("fetchMediaByFolder error:", error);
    return { response: { ok: false }, data: null };
  }
};

export const fetchMediaCatalog = async () => {
  try {
    const response = await fetch(`${BASE_URL}/media/catalog`);
    const data = await parseJsonSafe(response);
    return { response, data };
  } catch (error) {
    console.error("fetchMediaCatalog error:", error);
    return { response: { ok: false }, data: null };
  }
};
