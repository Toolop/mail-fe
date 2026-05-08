/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins"],
        montserrat: ["Montserrat"],
        pixel: ["Pixelify Sans"],
      },
      fontWeight: {
        medium: 500,
        regular: 400,
      },

      colors: {
        primary: "#0C66E4",
        "primary-variant": "#0055CC",
        "primary-others": "#E9F2FF",
        tertiary: "#6574cd",
        grey1: "#E5E5E5",
        grey2: "#89A0C3",
        background: "#FAFAFA",
        surface: "#FFFFFF",
      },
      backgroundImage: {
        login: "url('/public/login.jpg')",
      },
    },
    variants: {
      extend: {
        textColor: ["dark"], // Enable dark mode variant for text color
        backgroundColor: ["dark"], // Enable dark mode variant for background color
      },
    },
  },
};
