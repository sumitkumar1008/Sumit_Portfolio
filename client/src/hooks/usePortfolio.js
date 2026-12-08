import { useEffect, useState } from "react";
import {
  fetchExperiences,
  fetchGithubStats,
  fetchProfile,
  fetchProjectBySlug,
  fetchProjects,
  fetchSkills,
} from "../services/portfolio";
import {
  fallbackExperiences,
  fallbackGithubStats,
  fallbackProfile,
  fallbackProjects,
  fallbackSkills,
} from "../data/fallbackData";

export const useProfile = () => {
  const [data, setData] = useState(fallbackProfile);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = () => {
      fetchProfile()
        .then((res) => {
          if (active && res) setData(res);
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoading(false);
        });
    };
    load();
    window.addEventListener("portfolio:profile-updated", load);
    return () => {
      active = false;
      window.removeEventListener("portfolio:profile-updated", load);
    };
  }, []);

  return { data, loading };
};

let cachedProjects = null;

export const useProjects = (category = "all") => {
  const [allProjects, setAllProjects] = useState(() => cachedProjects || fallbackProjects);
  const [loading, setLoading] = useState(!cachedProjects);

  useEffect(() => {
    let active = true;
    const load = () => {
      fetchProjects()
        .then((res) => {
          if (active && Array.isArray(res) && res.length > 0) {
            cachedProjects = res;
            setAllProjects(res);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (active) setLoading(false);
        });
    };
    load();
    window.addEventListener("portfolio:projects-updated", load);
    return () => {
      active = false;
      window.removeEventListener("portfolio:projects-updated", load);
    };
  }, []);

  const data =
    category === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === category);

  return { data, loading };
};

export const useProject = (slug) => {
  const [data, setData] = useState(() => fallbackProjects.find((p) => p.slug === slug) || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError(false);
    fetchProjectBySlug(slug)
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) {
          const local = fallbackProjects.find((p) => p.slug === slug);
          if (local) {
            setData(local);
          } else {
            setData(null);
            setError(true);
          }
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return { data, loading, error };
};

export const useSkills = () => {
  const [data, setData] = useState(fallbackSkills);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchSkills()
      .then((res) => {
        if (active && Array.isArray(res) && res.length > 0) setData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, loading };
};

export const useExperiences = () => {
  const [data, setData] = useState(fallbackExperiences);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchExperiences()
      .then((res) => {
        if (active && Array.isArray(res) && res.length > 0) setData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, loading };
};

export const useGithubStats = () => {
  const [data, setData] = useState(fallbackGithubStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchGithubStats()
      .then((res) => {
        if (active && res) setData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { data, loading };
};
