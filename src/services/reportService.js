import Report from '../models/reportsModel.js';

const getReports = async () => {
    const reports = await Report.sequelize.query(`
        SELECT UPPER(region) as region, SUM(subscribes) as count
        FROM reports
        GROUP BY UPPER(region)

    `);

    const total = await Report.sequelize.query(`
        SELECT 'TOTAL IN UZB' as region, SUM(subscribes) as total
        FROM reports`)

    const result = {
        report: reports[0],
        allSubscribes: total[0][0].total
    }

    return result;
}

export default getReports