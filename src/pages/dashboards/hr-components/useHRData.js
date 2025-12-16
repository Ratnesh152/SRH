import { useState, useEffect } from 'react';
import { API_URL } from '../../../config';

export function useHRData() {
  const [userList, setUserList] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [syllabusList, setSyllabusList] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [enquiryList, setEnquiryList] = useState([]);
  const [feeStructures, setFeeStructures] = useState([]);
  const [marquees, setMarquees] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [facultyList2, setFacultyList2] = useState([]);
  const [placementList, setPlacementList] = useState([]);
  const [galleryList, setGalleryList] = useState([]);

  const token = localStorage.getItem('token_hr');

  const fetchUserList = async () => {
    try {
      const res = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setUserList(data);
    } catch (error) {
      console.error('Error fetching user list:', error);
    }
  };

  const fetchFacultyList = async () => {
    try {
      const res = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setFacultyList(data.filter(u => u.role === 'faculty'));
      }
    } catch (error) {
      console.error('Error fetching faculty list:', error);
    }
  };

  const fetchSchedules = async () => {
    try {
      const res = await fetch(`${API_URL}/schedules`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSchedules(data);
      }
    } catch (error) {
      console.error('Error fetching schedules:', error);
    }
  };

  const fetchSyllabus = async () => {
    try {
      const res = await fetch(`${API_URL}/syllabus`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSyllabusList(data);
      }
    } catch (error) {
      console.error('Error fetching syllabus:', error);
    }
  };

  const fetchContacts = async () => {
    try {
      const res = await fetch(`${API_URL}/contact`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setContacts(data);
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const fetchEnquiries = async () => {
    try {
      const res = await fetch(`${API_URL}/admission-enquiry`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setEnquiryList(data);
      }
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    }
  };

  const fetchFeeStructures = async () => {
    try {
      const res = await fetch(`${API_URL}/fees/structure`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setFeeStructures(data);
      }
    } catch (error) {
      console.error('Error fetching fee structures:', error);
    }
  };

  const fetchMarquees = async () => {
    try {
      const res = await fetch(`${API_URL}/marquee/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMarquees(data);
      }
    } catch (error) {
      console.error('Error fetching marquees:', error);
    }
  };

  const fetchNews = async () => {
    try {
      const res = await fetch(`${API_URL}/news/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setNewsList(data);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const fetchFacultyProfiles = async () => {
    try {
      const res = await fetch(`${API_URL}/faculty-profile/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setFacultyList2(data);
      }
    } catch (error) {
      console.error('Error fetching faculty profiles:', error);
    }
  };

  const fetchPlacements = async () => {
    try {
      const res = await fetch(`${API_URL}/placement/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setPlacementList(data);
      }
    } catch (error) {
      console.error('Error fetching placements:', error);
    }
  };

  const fetchGalleries = async () => {
    try {
      const res = await fetch(`${API_URL}/gallery/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setGalleryList(data);
      }
    } catch (error) {
      console.error('Error fetching galleries:', error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchUserList();
      fetchSchedules();
      fetchFacultyList();
      fetchSyllabus();
      fetchContacts();
      fetchEnquiries();
      fetchFeeStructures();
      fetchMarquees();
      fetchNews();
      fetchFacultyProfiles();
      fetchPlacements();
      fetchGalleries();
    }
  }, [token]);

  return {
    userList,
    schedules,
    facultyList,
    syllabusList,
    contacts,
    enquiryList,
    feeStructures,
    marquees,
    newsList,
    facultyList2,
    placementList,
    galleryList,
    fetchUserList,
    fetchSchedules,
    fetchFacultyList,
    fetchSyllabus,
    fetchContacts,
    fetchEnquiries,
    fetchFeeStructures,
    fetchMarquees,
    fetchNews,
    fetchFacultyProfiles,
    fetchPlacements,
    fetchGalleries
  };
}
