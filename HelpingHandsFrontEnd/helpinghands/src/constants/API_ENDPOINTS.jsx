const BASE_URL = "http://localhost:8080"; 

const API_ENDPOINTS = {

  // user 
  LOGIN: `${BASE_URL}/users/login`,
  REGISTER: `${BASE_URL}/users/register`,
  GET_USER: (userId) => `${BASE_URL}/users/${userId}`,
  UPDATE_USER: (userId) => `${BASE_URL}/users/update/${userId}`,
  POST_PROFILE_PICTURE_BY_USERID: (userId) => `${BASE_URL}/users/download/${userId}`,
  UPLOAD_PROFILE_PICTURE: `${BASE_URL}/users/upload`,

  // fundraisers
  GET_FUNDRAISER: `${BASE_URL}/fundraisers`,
  GET_FUNDRAISERS_BY_USER: (userId) => `${BASE_URL}/fundraisers/view-fundraisers/${userId}`,
  GET_FUNDRAISERS_BY_ID: (fundraiserId) => `${BASE_URL}/fundraisers/${fundraiserId}`,
  GET_SAVED_FUNDRAISER: `${BASE_URL}/saved-fundraisers`,
  GET_SAVED_FUNDRAISER_BY_SAVEID: (saveId) => `${BASE_URL}/saved-fundraisers/${saveId}`,
  GET_LATEST_FUNDRAISER: `${BASE_URL}/fundraisers/latest`,

  DELETE_SAVED_FUNDRAISER: (saveId) => `${BASE_URL}/saved-fundraisers/${saveId}`,
  PATCH_APPROVE_FUNDRAISER: (fundraiserId) => `${BASE_URL}/fundraisers/${fundraiserId}/approval`,

  // fundraiser-details
  GET_FUNDRAISER_DETAILS: `${BASE_URL}/fundraiser-details`,
  GET_FUNDRAISER_DETAILS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/fundraiser-details/${fundraiserId}`,
  UPLOAD_FUNDRAISER_DETAILS: `${BASE_URL}/fundraiser-details/upload`,

  //patient-verifications
  GET_PATIENT_VERIFICATIONS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/patient-verifications/${fundraiserId}`,
  GET_PATIENT_VERIFICATIONS: `${BASE_URL}/patient-verifications`,

  //medical-documents
  GET_MEDICAL_DOCUMENTS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/medical-documents/fetch/${fundraiserId}`,
  UPDATE_MEDICAL_DOCUMENTS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/medical-documents/update/${fundraiserId}`,
  UPLOAD_MEDICAL_DOCUMENTS: `${BASE_URL}/medical-documents/upload`,
  POST_HOSPITAL_DETAILS: `${BASE_URL}/hospital-details`,

  //hospital-details
  GET_HOSPITAL_DETAILS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/hospital-details/${fundraiserId}`,
  UPDATE_HOSPITAL_DETAILS_BY_ID: (hospitalDetailsId) => `${BASE_URL}/hospital-details/${hospitalDetailsId}`,

  //bank-details
  GET_BANK_DETAILS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/bank-details/${fundraiserId}`,
  GET_BANK_DETAILS_BY_ID: (bankDetailsId) => `${BASE_URL}/bank-details/${bankDetailsId}`,
  GET_BANK_DETAILS: `${BASE_URL}/bank-details`,

  //background-details
  GET_BACKGROUND_DETAILS_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/backgrounds/${fundraiserId}`,
  GET_BACKGROUND_DETAILS_BY_BACKGROUNDID: (backgroundId) => `${BASE_URL}/backgrounds/${backgroundId}`,
  GET_BACKGROUND_DETAILS: `${BASE_URL}/backgrounds`,

  //updates
  POST_UPDATES: `${BASE_URL}/updates`,
  GET_UPDATES_BY_FUNDRAISERID: (fundraiserId) => `${BASE_URL}/updates/fundraiser/${fundraiserId}`,

  //endpoint
  GET_ENDPOINT_BY_ID: (endpoint, id) => `${BASE_URL}/${endpoint}/${id}`,

  //download-receipt
  DOWNLOAD_RECEIPT_BY_DONATIONID: (donationId) => `${BASE_URL}/receipt/generate/${donationId}`,

  //donations
  GET_DONATIONS_BY_USERID: (userId) => `${BASE_URL}/donations/user/${userId}`,
  GET_DONATIONS_BY_DONATIONID: (donationId) => `${BASE_URL}/donations/${donationId}`,
  DONATION_SUCCESS_URL: (donationId) => `${BASE_URL}/donations/success?donationId=${donationId}`,

  //opean AI
  POST_OPENAI: "https://api.openai.com/v1/chat/completions",
  OPENAI_SITE_KEY: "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",

  //stripe-public-key
  STRIPE_PUBLIC_KEY: "pk_test_51QjgqfLEQrBZLFH1kQuw41WhvyRM2X53TzHb6z1yhDGN60UaqIJ0vggKNaGS71o6nTD7McEAjurRpWDsq1BvzDwc00mVeTlsxZ",
  PAYMENT_CHECKOUT_URL: "http://localhost:8080/payment/checkout",

  //recaptcha-site-key
  RECAPTCHA_SITE_KEY: "6LfWFtEqAAAAACfqOz8k0yjimItEdrK2VBod6sCq",

};

export { BASE_URL, API_ENDPOINTS };
