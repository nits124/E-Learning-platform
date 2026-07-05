// const TryCatch = (handler) => {
//   return async (req, res, next) => {
//     try {
//       await handler(req, res, next);
//     } catch (error) {
//       res.status(500).json({
//         message: error.message,
//       });
//     }
//   };
// };

// export default TryCatch;


const TryCatch = (handler) => {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      console.error(error);   // <-- Ye line add karo

      res.status(500).json({
        message: error.message,
      });
    }
  };
};

export default TryCatch;