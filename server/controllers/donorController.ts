import { Request, Response } from "express";
import { Donor } from "../models/Donor.js";
import { getIsConnected } from "../config/db.js";

// Let's seed initial in-memory donors in case MongoDB is not connected
interface MemoryDonor {
  _id: string;
  name: string;
  phone: string;
  bloodGroup: string;
  state: string;
  district: string;
  city: string;
  createdAt: Date;
}

let inMemoryDonors: MemoryDonor[] = [
  {
    _id: "m1",
    name: "Rahul S. Kumar",
    phone: "9847012345",
    bloodGroup: "O+",
    state: "Kerala",
    district: "Thiruvananthapuram",
    city: "Kazhakkoottam",
    createdAt: new Date("2026-01-10T10:00:00Z"),
  },
  {
    _id: "m2",
    name: "Anjali Menon",
    phone: "9744023456",
    bloodGroup: "B+",
    state: "Kerala",
    district: "Ernakulam",
    city: "Kakkanad",
    createdAt: new Date("2026-02-15T11:30:00Z"),
  },
  {
    _id: "m3",
    name: "Mohammed Fazil",
    phone: "9020034567",
    bloodGroup: "A-",
    state: "Kerala",
    district: "Kozhikode",
    city: "Nadakkavu",
    createdAt: new Date("2026-03-20T08:15:00Z"),
  },
  {
    _id: "m4",
    name: "Priya Lakshmi",
    phone: "8891045678",
    bloodGroup: "AB+",
    state: "Kerala",
    district: "Thrissur",
    city: "Guruvayur",
    createdAt: new Date("2026-04-05T14:45:00Z"),
  },
  {
    _id: "m5",
    name: "Siddharth V.",
    phone: "9447056789",
    bloodGroup: "O-",
    state: "Kerala",
    district: "Kollam",
    city: "Chinnakada",
    createdAt: new Date("2026-05-12T16:20:00Z"),
  },
  {
    _id: "m6",
    name: "Meera Nair",
    phone: "9656067890",
    bloodGroup: "A+",
    state: "Kerala",
    district: "Kottayam",
    city: "Pala",
    createdAt: new Date("2026-06-18T09:10:00Z"),
  },
];

// Helper to validate phone number (10 digits)
function isValidPhone(phone: string): boolean {
  // strip non-digits to check
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10;
}

// REGISTER DONOR
export const registerDonor = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, phone, bloodGroup, state, district, city } = req.body;

    // Required fields validation
    if (!name || !phone || !bloodGroup || !state || !district || !city) {
      res.status(400).json({ error: "All fields are required." });
      return;
    }

    // Phone format validation (must be 10 digits)
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      res.status(400).json({ error: "Phone number must be exactly 10 digits." });
      return;
    }

    const useMongo = getIsConnected();

    if (useMongo) {
      // Check if duplicate in MongoDB
      const existingDonor = await (Donor as any).findOne({ phone: cleanPhone });
      if (existingDonor) {
        res.status(400).json({ error: "Phone number already registered." });
        return;
      }

      // Save to MongoDB
      const newDonor = new Donor({
        name,
        phone: cleanPhone,
        bloodGroup,
        state,
        district,
        city,
      });

      const savedDonor = await newDonor.save();
      res.status(201).json(savedDonor);
    } else {
      // Check in-memory list
      const isDuplicate = inMemoryDonors.some((d) => d.phone === cleanPhone);
      if (isDuplicate) {
        res.status(400).json({ error: "Phone number already registered." });
        return;
      }

      // Save to memory
      const newInMemoryDonor: MemoryDonor = {
        _id: "m_" + Date.now(),
        name,
        phone: cleanPhone,
        bloodGroup,
        state,
        district,
        city,
        createdAt: new Date(),
      };

      inMemoryDonors.unshift(newInMemoryDonor);
      res.status(201).json(newInMemoryDonor);
    }
  } catch (error: any) {
    console.error("Error in registerDonor:", error);
    res.status(500).json({ error: "Server error occurred while registering donor." });
  }
};

// SEARCH DONORS
export const searchDonors = async (req: Request, res: Response): Promise<void> => {
  try {
    const { bloodGroup, state, district, city } = req.query;

    // Required filters validation
    if (!bloodGroup || !state || !district) {
      res.status(400).json({ error: "Blood Group, State and District are required query parameters." });
      return;
    }

    const useMongo = getIsConnected();

    // Prepare query filters
    const queryBlood = (bloodGroup as string).trim();
    const queryState = (state as string).trim();
    const queryDistrict = (district as string).trim();
    const queryCity = city ? (city as string).trim() : "";

    if (useMongo) {
      const filter: any = {
        bloodGroup: queryBlood,
        state: { $regex: new RegExp(`^${queryState}$`, "i") },
      };

      // Handle "All Districts" or specific district
      if (queryDistrict !== "All Districts") {
        filter.district = { $regex: new RegExp(`^${queryDistrict}$`, "i") };
      }

      if (queryCity) {
        filter.city = { $regex: new RegExp(queryCity, "i") };
      }

      const results = await (Donor as any).find(filter).sort({ createdAt: -1 });
      res.json(results);
    } else {
      // Memory filter
      const results = inMemoryDonors.filter((d) => {
        const matchesBlood = d.bloodGroup.toLowerCase() === queryBlood.toLowerCase();
        const matchesState = d.state.toLowerCase() === queryState.toLowerCase();
        
        let matchesDistrict = true;
        if (queryDistrict !== "All Districts") {
          matchesDistrict = d.district.toLowerCase() === queryDistrict.toLowerCase();
        }

        let matchesCity = true;
        if (queryCity) {
          matchesCity = d.city.toLowerCase().includes(queryCity.toLowerCase());
        }

        return matchesBlood && matchesState && matchesDistrict && matchesCity;
      });

      res.json(results);
    }
  } catch (error) {
    console.error("Error in searchDonors:", error);
    res.status(500).json({ error: "Server error occurred while searching donors." });
  }
};

// GET DONOR BY ID
export const getDonorById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const useMongo = getIsConnected();

    if (useMongo) {
      const donor = await (Donor as any).findById(id);
      if (!donor) {
        res.status(404).json({ error: "Donor not found." });
        return;
      }
      res.json(donor);
    } else {
      const donor = inMemoryDonors.find((d) => d._id === id);
      if (!donor) {
        res.status(404).json({ error: "Donor not found." });
        return;
      }
      res.json(donor);
    }
  } catch (error) {
    console.error("Error in getDonorById:", error);
    res.status(500).json({ error: "Server error occurred while retrieving donor." });
  }
};
