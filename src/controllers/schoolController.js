import { pool } from '../db.js';

export async function addSchool(req, res, next) {
  const { name, address, latitude, longitude } = req.body;
  try {
    const [result] = await pool.execute(
      `INSERT INTO schools (name, address, latitude, longitude)
       VALUES (:name, :address, :latitude, :longitude)`,
      {
        name,
        address,
        latitude: Number(latitude),
        longitude: Number(longitude),
      }
    );
    res.status(201).json({
      message: 'School created',
      school: {
        id: result.insertId,
        name,
        address,
        latitude: Number(latitude),
        longitude: Number(longitude),
      },
    });
  } catch (e) {
    next(e);
  }
}

export async function listSchools(req, res, next) {
  const userLat = Number(req.query.latitude);
  const userLon = Number(req.query.longitude);
  try {
    const [rows] = await pool.execute(
      `SELECT
         id,
         name,
         address,
         latitude,
         longitude,
         (
           6371 * ACOS(
             LEAST(
               1,
               GREATEST(
                 -1,
                 COS(RADIANS(:userLat)) * COS(RADIANS(latitude))
                   * COS(RADIANS(longitude) - RADIANS(:userLon))
                 + SIN(RADIANS(:userLat)) * SIN(RADIANS(latitude))
               )
             )
           )
         ) AS distance_km
       FROM schools
       ORDER BY distance_km ASC`,
      { userLat, userLon }
    );
    const schools = rows.map((row) => ({
      id: row.id,
      name: row.name,
      address: row.address,
      latitude: row.latitude,
      longitude: row.longitude,
      distance_km: Number(Number(row.distance_km).toFixed(3)),
    }));
    res.json({ count: schools.length, schools });
  } catch (e) {
    next(e);
  }
}
