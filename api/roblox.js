export default async function handler(req, res) {
    const username = req.url.split('/').pop();

    try {
        const response = await fetch(`https://users.roblox.com/v1/users/search?keyword=${username}&limit=1`);
        const data = await response.json();

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET');

        if (!data.data || data.data.length === 0) {
            return res.status(404).json({ status: 404, message: "User not found" });
        }

        const user = data.data[0];
        res.status(200).json({
            status: 200,
            id: user.id,
            name: user.name,
            displayName: user.displayName
        });
    } catch (error) {
        res.status(500).json({ status: 500, message: "Server Error" });
    }
}