const service = require("../service/service");

exports.manuData = async (req, res, next) => {
    try {
        // Cricket matches list (sport id 4)
        const url = "https://central.zplay1.in/pb/api/v1/events/matches/4";

        const manuData = await service.scraping(url);
        return res.status(200).json({ message: 'matches', data: manuData });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error });
    }
}

exports.sports = async (req, res, next) => {
    try {
        // Scorecard iframe data by id
        const { id } = req?.params;
        const url = `https://scorecard.oddstrad.com/get-scorecard-iframe/${id}/`;

        const sportsData = await service.scraping(url);
        return res.status(200).json({ message: 'scorecard data', data: sportsData });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error });
    }
}
exports.details = async (req, res, next) => {
    try {
        // Match details by event id
        const { id } = req?.params;
        const url = `https://central.zplay1.in/pb/api/v1/events/matchDetails?event_id=${id}`;

        const sportsData = await service.scraping(url);
        return res.status(200).json({ message: 'match details', data: sportsData });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error });
    }
}