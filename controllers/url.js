const shortid = require('shortid')
const {Url} = require('../models/url')


async function handleGenerateNewShortUrl(req, res) {
    const body = req.body
    if(!body.url) {
        return res.status(400).json({error : "Url is required"})
    }
    
    const shortId = shortid.generate()

    await Url.create({
        shortId : shortId,
        redirectUrl : body.url,
        visitHistory : [],
        createdBy : req.user._id
    })

    return res.render('home', {
        id : shortId
    })

}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.id
    const result = await Url.findOne({
        shortId
    })
    return res.json({
        totalClicks : result.visitHistory.length,
        analytics :  result.visitHistory
    })
}
    

module.exports = {
    handleGenerateNewShortUrl,
    handleGetAnalytics
}