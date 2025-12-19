
export const API_BASE_URL = "https://b3akw57fu5.execute-api.us-east-1.amazonaws.com/dev";
// export const API_BASE_URL = "http://localhost:8000";
export const getDateString = (date) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}
export const siteKey = '6Lcp4Y0rAAAAAD_kq7y5aB5QlfGM5QLlbxywSlBu'
