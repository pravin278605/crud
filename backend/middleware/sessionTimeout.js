module.exports=(req,res,next) => {
    if(req.session && req.session.user) {
            req.session.cookie.maxAge = 5 * 60 * 1000;

    }
    next();
};