import getReports from "../services/reportService.js"


const getReport = async (req, res) => {
    const report = await getReports()

    res.json(report)
}

export default {
    getReport
}
