// Auto-generated from realmadrid.com — 2026-11-16T11:22:58.739Z
// Source: https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla
// Regenerar: npm run sync:rm-plantilla

export interface RmbOfficialTrophyStats {
  season?: string;
  phase?: string;
  matches_played: number;
  points: number;
  rebounds: number;
  assists: number;
  minutes_played?: number;
  valuation?: number;
  steals?: number;
  blocks?: number;
  ppg?: number;
  rpg?: number;
  apg?: number;
  source?: string;
  updated_at?: string;
}

export interface RmbOfficialPlayerProfile {
  legacyId: string;
  slug: string;
  profile_url: string;
  firstName: string;
  lastName: string;
  full_name: string;
  nickname: string | null;
  dorsal: number;
  position: string | null;
  position_demo: string;
  opta_position: string | null;
  nationality: string | null;
  birth_date: string | null;
  birth_place: string | null;
  weight: string | null;
  height: string | null;
  photo_url: string | null;
  debut: string | null;
  trajectory: string;
  trajectory_items: string[];
  palmares: string[];
  matches_played: number;
  points: number;
  rebounds: number;
  assists: number;
  minutes_played: number;
  valuation: number;
  ppg: number;
  rpg: number;
  apg: number;
  competition_stats: Record<string, { stats: RmbOfficialTrophyStats }>;
}

export interface RmbOfficialStaffProfile {
  legacyId: string;
  slug: string;
  profile_url: string;
  full_name: string;
  firstName: string;
  lastName: string;
  role: string;
  nationality: string | null;
  birth_date: string | null;
  birth_place: string | null;
  photo_url: string | null;
  trajectory: string;
  trajectory_items: string[];
  palmares: string[];
}

export const RMB_OFFICIAL_SOURCE = "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla";
export const RMB_OFFICIAL_SYNCED_AT = "2026-11-16T11:22:58.739Z";

export const RMB_OFFICIAL_PLAYERS: RmbOfficialPlayerProfile[] = [
  {
    "legacyId": "p1",
    "slug": "facundo-campazzo",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/facundo-campazzo",
    "firstName": "Facundo",
    "lastName": "Campazzo",
    "full_name": "Facundo Campazzo",
    "nickname": "Campazzo",
    "dorsal": 7,
    "position": "Base",
    "position_demo": "base",
    "opta_position": "point_guard",
    "nationality": "Argentina",
    "birth_date": "1991-03-23",
    "birth_place": "Ciudad de Córdoba (Argentina)",
    "weight": "84 kg.",
    "height": "1,81 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/CAMPAZZO_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": "26/09/2014 Real Madrid 89-76 Valencia Basket",
    "trajectory": "Peñarol (2008-2014), Real Madrid (2014-2015), UCAM Murcia (2015-2017), Real Madrid (2017-2020), Denver Nuggets (2020-2022), Dallas Mavericks (2022), Estrella Roja (2022-2023), Real Madrid (2023- )",
    "trajectory_items": [
      "Peñarol (2008-2014)",
      "Real Madrid (2014-2015)",
      "UCAM Murcia (2015-2017)",
      "Real Madrid (2017-2020)",
      "Denver Nuggets (2020-2022)",
      "Dallas Mavericks (2022)",
      "Estrella Roja (2022-2023)",
      "Real Madrid (2023- )"
    ],
    "palmares": [
      "2 Copas de Europa",
      "1 Supercopa de Europa",
      "5 Ligas ACB",
      "3 Copas del Rey",
      "5 Supercopas de España",
      "4 Ligas Argentinas",
      "1 Liga de las Américas",
      "1 Copa Argentina",
      "1 Plata Mundial",
      "2 Platas AmeriCup",
      "1 Oro Sudamericano",
      "1 MVP Liga ACB",
      "2 MVP de la Final de la ACB",
      "2 MVP Copa del Rey",
      "3 Trofeos MVP de la Supercopa",
      "1 Mejor quinteto de la Euroliga",
      "3 Trofeos Mejor quinteto Liga ACB"
    ],
    "matches_played": 16,
    "points": 141,
    "rebounds": 39,
    "assists": 93,
    "minutes_played": 332,
    "valuation": 206,
    "ppg": 8.8,
    "rpg": 2.4,
    "apg": 5.8,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 5,
          "points": 42,
          "rebounds": 12,
          "assists": 36,
          "minutes_played": 94,
          "valuation": 64,
          "steals": 3,
          "blocks": 0,
          "ppg": 8.4,
          "rpg": 2.4,
          "apg": 7.2,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:21:54.584Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 9,
          "points": 87,
          "rebounds": 21,
          "assists": 44,
          "minutes_played": 179,
          "valuation": 120,
          "steals": 5,
          "blocks": 2,
          "ppg": 9.7,
          "rpg": 2.3,
          "apg": 4.9,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:21:54.586Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p5",
    "slug": "theo-maledon",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/theo-maledon",
    "firstName": "Théo",
    "lastName": "Maledon",
    "full_name": "Théo Maledon",
    "nickname": "Maledon",
    "dorsal": 12,
    "position": "Base",
    "position_demo": "base",
    "opta_position": "point_guard",
    "nationality": null,
    "birth_date": "2001-06-12",
    "birth_place": "Ruan (Francia)",
    "weight": "87 kg.",
    "height": "1,95 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/MALEDON_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Cantera del SPO Rouen, Centre Federal du Basket-ball (2015-17), LDLC ASVEL Villeurbanne (2017-20), Oklahoma City Thunder (2020-21), Oklahoma City Blue (G-League) (2021-22), Charlotte Hornets (2022-23), Greensboro Swarm (G-League) (2022-23), Charlotte Hornets (2023-24), Phoenix Suns (2023-24), Sioux Fall Skyforce (G-League) (2024), LDLC ASVEL Villeurbanne (2024-25), Real Madrid (2025- )",
    "trajectory_items": [
      "Cantera del SPO Rouen",
      "Centre Federal du Basket-ball (2015-17)",
      "LDLC ASVEL Villeurbanne (2017-20)",
      "Oklahoma City Thunder (2020-21)",
      "Oklahoma City Blue (G-League) (2021-22)",
      "Charlotte Hornets (2022-23)",
      "Greensboro Swarm (G-League) (2022-23)",
      "Charlotte Hornets (2023-24)",
      "Phoenix Suns (2023-24)",
      "Sioux Fall Skyforce (G-League) (2024)",
      "LDLC ASVEL Villeurbanne (2024-25)",
      "Real Madrid (2025- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 Liga de Francia",
      "1 Copa de Francia",
      "1 Plata Eurobasket",
      "1 Euroliga Júnior",
      "1 Oro Europeo Sub-16",
      "1 Plata Mundial Sub-17"
    ],
    "matches_played": 16,
    "points": 253,
    "rebounds": 54,
    "assists": 79,
    "minutes_played": 341,
    "valuation": 328,
    "ppg": 15.8,
    "rpg": 3.4,
    "apg": 4.9,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 5,
          "points": 92,
          "rebounds": 15,
          "assists": 26,
          "minutes_played": 103,
          "valuation": 129,
          "steals": 3,
          "blocks": 0,
          "ppg": 18.4,
          "rpg": 3,
          "apg": 5.2,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:21:58.196Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 9,
          "points": 147,
          "rebounds": 36,
          "assists": 47,
          "minutes_played": 209,
          "valuation": 184,
          "steals": 5,
          "blocks": 3,
          "ppg": 16.3,
          "rpg": 4,
          "apg": 5.2,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:21:58.196Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p8",
    "slug": "andres-feliz",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/andres-feliz",
    "firstName": "Andrés",
    "lastName": "Feliz",
    "full_name": "Andrés Feliz",
    "nickname": "Feliz",
    "dorsal": 24,
    "position": "Base",
    "position_demo": "base",
    "opta_position": "point_guard",
    "nationality": null,
    "birth_date": "1997-07-15",
    "birth_place": "Santo Domingo (República Dominicana)",
    "weight": "94 kg.",
    "height": "1,86 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/FELIZ_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Northwest Florida State College (2016-2018), University of Illinois (2018-2020), C. B. Prat LEB Oro (2020-2021), Joventut (2021-2024), Real Madrid (2024- )",
    "trajectory_items": [
      "Northwest Florida State College (2016-2018)",
      "University of Illinois (2018-2020)",
      "C. B. Prat LEB Oro (2020-2021)",
      "Joventut (2021-2024)",
      "Real Madrid (2024- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 Liga ACB",
      "1 Trofeo Mejor quinteto Liga ACB"
    ],
    "matches_played": 19,
    "points": 227,
    "rebounds": 62,
    "assists": 71,
    "minutes_played": 399,
    "valuation": 257,
    "ppg": 11.9,
    "rpg": 3.3,
    "apg": 3.7,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 6,
          "points": 59,
          "rebounds": 22,
          "assists": 20,
          "minutes_played": 116,
          "valuation": 79,
          "steals": 4,
          "blocks": 1,
          "ppg": 9.8,
          "rpg": 3.7,
          "apg": 3.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:01.273Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 11,
          "points": 147,
          "rebounds": 34,
          "assists": 45,
          "minutes_played": 237,
          "valuation": 163,
          "steals": 6,
          "blocks": 3,
          "ppg": 13.4,
          "rpg": 3.1,
          "apg": 4.1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:01.273Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p6",
    "slug": "sergio-llull-melia",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/sergio-llull-melia",
    "firstName": "Sergio",
    "lastName": "Llull Meliá",
    "full_name": "Sergio Llull Meliá",
    "nickname": "Llull",
    "dorsal": 23,
    "position": "Base-escolta",
    "position_demo": "escolta",
    "opta_position": "guard_foreward",
    "nationality": "Espanola",
    "birth_date": "1987-11-15",
    "birth_place": "Mahón (Menorca)",
    "weight": "100 kg.",
    "height": "1,90 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/LLULL_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": "17/05/2007  Real Madrid 84-81 Valencia Basket",
    "trajectory": "La Salle Mahón (2002-2003), CB i Unió Manresana (2003-2005), Finques Olesa (2005-2006), Ricoh Manresa (2006-2007), Real Madrid (2007- )",
    "trajectory_items": [
      "La Salle Mahón (2002-2003)",
      "CB i Unió Manresana (2003-2005)",
      "Finques Olesa (2005-2006)",
      "Ricoh Manresa (2006-2007)",
      "Real Madrid (2007- )"
    ],
    "palmares": [
      "3 Copas de Europa",
      "1 Supercopa de Europa",
      "1 Copa Intercontinental",
      "9 Ligas ACB",
      "7 Copas del Rey",
      "9 Supercopas de España",
      "1 Oro Mundobasket",
      "3 Oros Eurobasket",
      "1 Plata JJOO Londres",
      "1 Bronce JJOO Río",
      "1 Europeo Junior",
      "1 Plata Europeo sub-20",
      "1 Bronce Eurobasket",
      "1 MVP de la Euroliga",
      "1 MVP Liga ACB",
      "1 MVP Intercontinental",
      "2 Trofeos MVP Copa del Rey",
      "3 Trofeos MVP de la Supercopa",
      "2 Trofeos MVP de la Final de la ACB",
      "1 Mejor quinteto de la Euroliga",
      "3 Trofeos Mejor quinteto Liga ACB"
    ],
    "matches_played": 10,
    "points": 65,
    "rebounds": 12,
    "assists": 24,
    "minutes_played": 134,
    "valuation": 62,
    "ppg": 6.5,
    "rpg": 1.2,
    "apg": 2.4,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 7,
          "points": 47,
          "rebounds": 9,
          "assists": 17,
          "minutes_played": 94,
          "valuation": 46,
          "steals": 6,
          "blocks": 0,
          "ppg": 6.7,
          "rpg": 1.3,
          "apg": 2.4,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:02.641Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 2,
          "points": 15,
          "rebounds": 2,
          "assists": 6,
          "minutes_played": 37,
          "valuation": 13,
          "steals": 2,
          "blocks": 0,
          "ppg": 7.5,
          "rpg": 1,
          "apg": 3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:02.641Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p20",
    "slug": "nick-smith",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/nick-smith",
    "firstName": "Nick",
    "lastName": "Smith",
    "full_name": "Nick Smith",
    "nickname": "Smith Jr.",
    "dorsal": 1,
    "position": "Escolta",
    "position_demo": "escolta",
    "opta_position": "shooting_guard",
    "nationality": null,
    "birth_date": "2004-04-18",
    "birth_place": "Jacksonville, Arkansas (Estados Unidos)",
    "weight": "84 kg.",
    "height": "1,89 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/NICK_SMITH_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "University of Arkansas (2022-23), Charlotte Hornets (2023-25), Greensboro Swarm (2023-25), Los Ángeles Lakers (2025-26), South Bay Lakers (2025-26), Real Madrid (2026- )",
    "trajectory_items": [
      "University of Arkansas (2022-23)",
      "Charlotte Hornets (2023-25)",
      "Greensboro Swarm (2023-25)",
      "Los Ángeles Lakers (2025-26)",
      "South Bay Lakers (2025-26)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa"
    ],
    "matches_played": 12,
    "points": 96,
    "rebounds": 24,
    "assists": 14,
    "minutes_played": 175,
    "valuation": 54,
    "ppg": 8,
    "rpg": 2,
    "apg": 1.2,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 4,
          "points": 38,
          "rebounds": 10,
          "assists": 5,
          "minutes_played": 67,
          "valuation": 18,
          "steals": 1,
          "blocks": 0,
          "ppg": 9.5,
          "rpg": 2.5,
          "apg": 1.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:06.156Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 8,
          "points": 58,
          "rebounds": 14,
          "assists": 9,
          "minutes_played": 108,
          "valuation": 36,
          "steals": 4,
          "blocks": 1,
          "ppg": 7.3,
          "rpg": 1.8,
          "apg": 1.1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:06.156Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p3",
    "slug": "maksym-shulga",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/maksym-shulga",
    "firstName": "Maksym",
    "lastName": "Shulga",
    "full_name": "Maksym Shulga",
    "nickname": "Shulga",
    "dorsal": 2,
    "position": "Escolta",
    "position_demo": "escolta",
    "opta_position": "shooting_guard",
    "nationality": null,
    "birth_date": "2002-06-25",
    "birth_place": "Kiev (Ucrania)",
    "weight": "94 kg",
    "height": "1,95 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/SHULGA_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Utah State NCAA (2020-2023), VCU Rams NCAA (2023-2025), Maine Celtics G-League (2025-2026), Boston Celtics (2025-2026), Real Madrid (2026- )",
    "trajectory_items": [
      "Utah State NCAA (2020-2023)",
      "VCU Rams NCAA (2023-2025)",
      "Maine Celtics G-League (2025-2026)",
      "Boston Celtics (2025-2026)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa"
    ],
    "matches_played": 8,
    "points": 29,
    "rebounds": 5,
    "assists": 7,
    "minutes_played": 68,
    "valuation": 17,
    "ppg": 3.6,
    "rpg": 0.6,
    "apg": 0.9,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 4,
          "points": 23,
          "rebounds": 5,
          "assists": 4,
          "minutes_played": 47,
          "valuation": 18,
          "steals": 2,
          "blocks": 0,
          "ppg": 5.8,
          "rpg": 1.3,
          "apg": 1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:09.790Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 3,
          "points": 6,
          "rebounds": 0,
          "assists": 3,
          "minutes_played": 16,
          "valuation": 3,
          "steals": 1,
          "blocks": 0,
          "ppg": 2,
          "rpg": 0,
          "apg": 1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:09.790Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p9",
    "slug": "timothe-luwawu-cabarrot",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/timothe-luwawu-cabarrot",
    "firstName": "Timothé",
    "lastName": "Luwawu-Cabarrot",
    "full_name": "Timothé Luwawu-Cabarrot",
    "nickname": "Luwawu-Cabarrot",
    "dorsal": 3,
    "position": "Alero",
    "position_demo": "alero",
    "opta_position": "foreward",
    "nationality": null,
    "birth_date": "1995-05-09",
    "birth_place": "Cannes (Francia)",
    "weight": "95 kg",
    "height": "2,01 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/CABARROT_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Antibes (2012-2015), Mega Leks (2015-2016), Philadelphia 76ers (2016-2018), Oklahoma City Thunder (2018-2019), Chicago Bulls (2019), Brooklyn Nets (2019-2021), Atlanta Hawks (2021-2022), Olimpia Milán (2022-2023), ASVEL Villeurbanne (2023-2024), Baskonia (2024-2026), Real Madrid (2026- )",
    "trajectory_items": [
      "Antibes (2012-2015)",
      "Mega Leks (2015-2016)",
      "Philadelphia 76ers (2016-2018)",
      "Oklahoma City Thunder (2018-2019)",
      "Chicago Bulls (2019)",
      "Brooklyn Nets (2019-2021)",
      "Atlanta Hawks (2021-2022)",
      "Olimpia Milán (2022-2023)",
      "ASVEL Villeurbanne (2023-2024)",
      "Baskonia (2024-2026)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 Liga de Italia",
      "1 Copa del Rey",
      "1 Copa de Serbia",
      "1 Mejor quinteto de la ACB",
      "1 Plata JJOO Tokio",
      "1 Plata Eurobasket"
    ],
    "matches_played": 18,
    "points": 237,
    "rebounds": 46,
    "assists": 22,
    "minutes_played": 366,
    "valuation": 158,
    "ppg": 13.2,
    "rpg": 2.6,
    "apg": 1.2,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 5,
          "points": 97,
          "rebounds": 21,
          "assists": 6,
          "minutes_played": 120,
          "valuation": 82,
          "steals": 3,
          "blocks": 0,
          "ppg": 19.4,
          "rpg": 4.2,
          "apg": 1.2,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:13.265Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 11,
          "points": 108,
          "rebounds": 18,
          "assists": 8,
          "minutes_played": 196,
          "valuation": 49,
          "steals": 5,
          "blocks": 0,
          "ppg": 9.8,
          "rpg": 1.6,
          "apg": 0.7,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:13.265Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p10",
    "slug": "alberto-abalde-diaz",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/alberto-abalde-diaz",
    "firstName": "Alberto",
    "lastName": "Abalde Díaz",
    "full_name": "Alberto Abalde Díaz",
    "nickname": "Abalde",
    "dorsal": 6,
    "position": "Alero",
    "position_demo": "alero",
    "opta_position": "foreward",
    "nationality": "Espanola",
    "birth_date": "1995-12-15",
    "birth_place": "Ferrol",
    "weight": "92 kg.",
    "height": "2,02 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/ABALDE_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": "12/09/2020 Tenerife 79-92 Real Madrid",
    "trajectory": "Joventut (2013-2017), Valencia Basket (2017-2020), Real Madrid (2020- )",
    "trajectory_items": [
      "Joventut (2013-2017)",
      "Valencia Basket (2017-2020)",
      "Real Madrid (2020- )"
    ],
    "palmares": [
      "1 Copa de Europa",
      "1 Supercopa de Europa",
      "3 Ligas ACB",
      "1 Copa del Rey",
      "4 Supercopas de España",
      "1 EuroCup",
      "2 Platas Europeo Sub-20"
    ],
    "matches_played": 19,
    "points": 142,
    "rebounds": 51,
    "assists": 32,
    "minutes_played": 328,
    "valuation": 159,
    "ppg": 7.5,
    "rpg": 2.7,
    "apg": 1.7,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 6,
          "points": 50,
          "rebounds": 22,
          "assists": 9,
          "minutes_played": 102,
          "valuation": 62,
          "steals": 4,
          "blocks": 0,
          "ppg": 8.3,
          "rpg": 3.7,
          "apg": 1.5,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:17.429Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 11,
          "points": 87,
          "rebounds": 25,
          "assists": 19,
          "minutes_played": 200,
          "valuation": 90,
          "steals": 7,
          "blocks": 0,
          "ppg": 7.9,
          "rpg": 2.3,
          "apg": 1.7,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:17.429Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p11",
    "slug": "gabriele-procida",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/gabriele-procida",
    "firstName": "Gabriele",
    "lastName": "Procida",
    "full_name": "Gabriele Procida",
    "nickname": "Procida",
    "dorsal": 9,
    "position": "Alero",
    "position_demo": "alero",
    "opta_position": "foreward",
    "nationality": null,
    "birth_date": "2002-06-01",
    "birth_place": "Como (Italia)",
    "weight": "91 kg.",
    "height": "2,01 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/PROCIDA_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Pallacanestro Cantú (2019-2021), Fortitudo Bologna (2021-2022), Alba Berlín (2022-2025), Real Madrid (2025- )",
    "trajectory_items": [
      "Pallacanestro Cantú (2019-2021)",
      "Fortitudo Bologna (2021-2022)",
      "Alba Berlín (2022-2025)",
      "Real Madrid (2025- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 Rising Star Euroliga"
    ],
    "matches_played": 12,
    "points": 79,
    "rebounds": 21,
    "assists": 6,
    "minutes_played": 192,
    "valuation": 84,
    "ppg": 6.6,
    "rpg": 1.8,
    "apg": 0.5,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 5,
          "points": 33,
          "rebounds": 8,
          "assists": 4,
          "minutes_played": 94,
          "valuation": 31,
          "steals": 7,
          "blocks": 2,
          "ppg": 6.6,
          "rpg": 1.6,
          "apg": 0.8,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:20.176Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 7,
          "points": 46,
          "rebounds": 13,
          "assists": 2,
          "minutes_played": 98,
          "valuation": 53,
          "steals": 4,
          "blocks": 0,
          "ppg": 6.6,
          "rpg": 1.9,
          "apg": 0.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:20.176Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p4",
    "slug": "gabriel-deck",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/gabriel-deck",
    "firstName": "Gabriel",
    "lastName": "Deck",
    "full_name": "Gabriel Deck",
    "nickname": "Deck",
    "dorsal": 14,
    "position": "Alero",
    "position_demo": "alero",
    "opta_position": "foreward",
    "nationality": "Argentina",
    "birth_date": "1995-02-08",
    "birth_place": "Colonia Dora (Argentina)",
    "weight": "101 kg.",
    "height": "1,98 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/DECK_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": "21/09/2018 Obradoiro 61-81 Real Madrid",
    "trajectory": "Quimsa (2009-2016), San Lorenzo de Almagro (2016-2018), Real Madrid (2018-2021), Oklahoma City Thunders (2021), Real Madrid (2022-)",
    "trajectory_items": [
      "Quimsa (2009-2016)",
      "San Lorenzo de Almagro (2016-2018)",
      "Real Madrid (2018-2021)",
      "Oklahoma City Thunders (2021)",
      "Real Madrid (2022-)"
    ],
    "palmares": [
      "1 Copa de Europa",
      "1 Supercopa de Europa",
      "4 Ligas ACB",
      "2 Copas del Rey",
      "5 Supercopas de España",
      "1 Oro AmeriCup",
      "1 Oro Juegos Panamericanos",
      "1 Plata Mundial",
      "2 Platas Americup",
      "3 Ligas Argentinas",
      "1 Liga de las Américas",
      "1 Liga Sudamericana de Clubes",
      "1 MVP de la AmeriCup",
      "2 Trofeos MVP de la Final de la Liga argentina",
      "1 MVP de la Liga argentina",
      "1 MVP de la Liga de las Américas",
      "1 Mejor quinteto de la Americup",
      "2 Trofeos Mejor Quinteto de la Liga Argentina"
    ],
    "matches_played": 6,
    "points": 35,
    "rebounds": 22,
    "assists": 4,
    "minutes_played": 113,
    "valuation": 32,
    "ppg": 5.8,
    "rpg": 3.7,
    "apg": 0.7,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 1,
          "points": 9,
          "rebounds": 8,
          "assists": 0,
          "minutes_played": 24,
          "valuation": 8,
          "steals": 0,
          "blocks": 0,
          "ppg": 9,
          "rpg": 8,
          "apg": 0,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:23.608Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 3,
          "points": 3,
          "rebounds": 4,
          "assists": 1,
          "minutes_played": 51,
          "valuation": -3,
          "steals": 0,
          "blocks": 0,
          "ppg": 1,
          "rpg": 1.3,
          "apg": 0.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:23.608Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p18",
    "slug": "jaime-pradilla-gayan",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/jaime-pradilla-gayan",
    "firstName": "Jaime",
    "lastName": "Pradilla Gayán",
    "full_name": "Jaime Pradilla Gayán",
    "nickname": "Pradilla",
    "dorsal": 4,
    "position": "Ala-pívot",
    "position_demo": "ala-pivot",
    "opta_position": "center_foreward",
    "nationality": "Española",
    "birth_date": "2001-01-03",
    "birth_place": "Zaragoza (España)",
    "weight": "105 kg.",
    "height": "2,05 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/PRADILLA_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Casademont Zaragoza (2018-2019), Palencia Basket (2019-2020), Valencia Basket (2020-2026), Real Madrid (2026- )",
    "trajectory_items": [
      "Casademont Zaragoza (2018-2019)",
      "Palencia Basket (2019-2020)",
      "Valencia Basket (2020-2026)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 Liga ACB",
      "1 Supercopa de España",
      "1 Oro Eurobasket",
      "1 Oro Europeo Sub-18",
      "1 Oro Europeo Sub-16"
    ],
    "matches_played": 20,
    "points": 139,
    "rebounds": 93,
    "assists": 32,
    "minutes_played": 346,
    "valuation": 217,
    "ppg": 7,
    "rpg": 4.7,
    "apg": 1.6,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 7,
          "points": 63,
          "rebounds": 49,
          "assists": 8,
          "minutes_played": 143,
          "valuation": 109,
          "steals": 7,
          "blocks": 0,
          "ppg": 9,
          "rpg": 7,
          "apg": 1.1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:24.926Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 11,
          "points": 52,
          "rebounds": 34,
          "assists": 16,
          "minutes_played": 157,
          "valuation": 75,
          "steals": 6,
          "blocks": 1,
          "ppg": 4.7,
          "rpg": 3.1,
          "apg": 1.5,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:24.926Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p13",
    "slug": "chukwuma-julian-okeke",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/chukwuma-julian-okeke",
    "firstName": "Chukwuma Julian",
    "lastName": "Okeke",
    "full_name": "Chukwuma Julian Okeke",
    "nickname": "Okeke",
    "dorsal": 8,
    "position": "Ala-pívot",
    "position_demo": "ala-pivot",
    "opta_position": "center_foreward",
    "nationality": null,
    "birth_date": "1998-08-18",
    "birth_place": "Atlanta (Estados Unidos)",
    "weight": "109 kg.",
    "height": "2,01 m. ",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/OKEKE_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Westlake High School de Atlanta, Universidad de Auburn (2017-19), Orlando Magic (2020-24), Lakeland Magic (2022-23), Westchester Knicks (2024-25), Philadelphia 76ers (2025), Cleveland Cavaliers (2025), Real Madrid (2025-)",
    "trajectory_items": [
      "Westlake High School de Atlanta",
      "Universidad de Auburn (2017-19)",
      "Orlando Magic (2020-24)",
      "Lakeland Magic (2022-23)",
      "Westchester Knicks (2024-25)",
      "Philadelphia 76ers (2025)",
      "Cleveland Cavaliers (2025)",
      "Real Madrid (2025-)"
    ],
    "palmares": [
      "1 Supercopa de Europa"
    ],
    "matches_played": 17,
    "points": 106,
    "rebounds": 45,
    "assists": 21,
    "minutes_played": 292,
    "valuation": 117,
    "ppg": 6.2,
    "rpg": 2.6,
    "apg": 1.2,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 5,
          "points": 29,
          "rebounds": 13,
          "assists": 9,
          "minutes_played": 94,
          "valuation": 29,
          "steals": 2,
          "blocks": 3,
          "ppg": 5.8,
          "rpg": 2.6,
          "apg": 1.8,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:28.283Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 10,
          "points": 71,
          "rebounds": 31,
          "assists": 12,
          "minutes_played": 183,
          "valuation": 92,
          "steals": 8,
          "blocks": 4,
          "ppg": 7.1,
          "rpg": 3.1,
          "apg": 1.2,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:28.283Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p7",
    "slug": "usman-garuba",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/usman-garuba",
    "firstName": "Usman",
    "lastName": "Garuba",
    "full_name": "Usman Garuba",
    "nickname": "Garuba",
    "dorsal": 16,
    "position": "Ala-pívot",
    "position_demo": "ala-pivot",
    "opta_position": "center_foreward",
    "nationality": null,
    "birth_date": "2002-03-09",
    "birth_place": "Madrid",
    "weight": "116 kg.",
    "height": "2,03 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/GARUBA_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": "28/10/2018 Real Madrid 90-77 San Pablo Burgos",
    "trajectory": "-Azuqueca C.B. (2012-2013), -Categorías inferiores del Real Madrid (2013-2019), -Real Madrid (2019-2021), -Houston Rockets (2021-2023), -Rio Grande Valley Vipers G-League (2021-2022), -Golden State Warriors (2023-2024), -Santa Cruz Warriors G-League (2023-2024), -Real Madrid (2024- )",
    "trajectory_items": [
      "-Azuqueca C.B. (2012-2013)",
      "-Categorías inferiores del Real Madrid (2013-2019)",
      "-Real Madrid (2019-2021)",
      "-Houston Rockets (2021-2023)",
      "-Rio Grande Valley Vipers G-League (2021-2022)",
      "-Golden State Warriors (2023-2024)",
      "-Santa Cruz Warriors G-League (2023-2024)",
      "-Real Madrid (2024- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "2 Ligas ACB",
      "1 Copa del Rey",
      "2 Supercopas de España",
      "1 Oro Eurobasket",
      "1 Euroliga Júnior",
      "1 Rising Star Euroliga",
      "1 Mejor joven Liga ACB"
    ],
    "matches_played": 0,
    "points": 0,
    "rebounds": 0,
    "assists": 0,
    "minutes_played": 0,
    "valuation": 0,
    "ppg": 0,
    "rpg": 0,
    "apg": 0,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "steals": 0,
          "blocks": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:31.732Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p12",
    "slug": "mikael-olli-axel-jantunen",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/mikael-olli-axel-jantunen",
    "firstName": "Mikael Olli",
    "lastName": "Axel Jantunen",
    "full_name": "Mikael Olli Axel Jantunen",
    "nickname": "Jantunen",
    "dorsal": 20,
    "position": "Ala-pívot",
    "position_demo": "ala-pivot",
    "opta_position": "center_foreward",
    "nationality": "Finlandés",
    "birth_date": "2000-04-20",
    "birth_place": "Helsinki (Finlandia)",
    "weight": "104 kg.",
    "height": "2,05 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/JANTUNEN_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "HBA Märsky (2016-2019), Universidad de Utah (2019-2021), BC Oostende (2021-2022), Treviso Basket (2022-2023), Paris Basketball (2023-2025), Fenerbahce (2025-2026), Real Madrid (2026- )",
    "trajectory_items": [
      "HBA Märsky (2016-2019)",
      "Universidad de Utah (2019-2021)",
      "BC Oostende (2021-2022)",
      "Treviso Basket (2022-2023)",
      "Paris Basketball (2023-2025)",
      "Fenerbahce (2025-2026)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 EuroCup",
      "1 Liga de Turquía",
      "1 Liga de Francia",
      "1 Liga de Bélgica",
      "1 Copa de Turquía",
      "1 Copa de Francia",
      "1 Supercopa de Turquía",
      "1 Supercopa de Bélgica",
      "1 Copa de la Liga de Francia"
    ],
    "matches_played": 15,
    "points": 115,
    "rebounds": 46,
    "assists": 18,
    "minutes_played": 262,
    "valuation": 146,
    "ppg": 7.7,
    "rpg": 3.1,
    "apg": 1.2,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 4,
          "points": 42,
          "rebounds": 19,
          "assists": 5,
          "minutes_played": 69,
          "valuation": 59,
          "steals": 2,
          "blocks": 1,
          "ppg": 10.5,
          "rpg": 4.8,
          "apg": 1.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:34.864Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 9,
          "points": 57,
          "rebounds": 23,
          "assists": 9,
          "minutes_played": 158,
          "valuation": 67,
          "steals": 2,
          "blocks": 1,
          "ppg": 6.3,
          "rpg": 2.6,
          "apg": 1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:34.864Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p16",
    "slug": "eli-john-ndiaye",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/eli-john-ndiaye",
    "firstName": "Eli John",
    "lastName": "Ndiaye Faye",
    "full_name": "Eli John Ndiaye Faye",
    "nickname": "Ndiaye",
    "dorsal": 44,
    "position": "Ala-pívot",
    "position_demo": "ala-pivot",
    "opta_position": "center_foreward",
    "nationality": null,
    "birth_date": "2004-06-26",
    "birth_place": "Guediawaye (Senegal)",
    "weight": null,
    "height": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/NDIAYE_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "",
    "trajectory_items": [],
    "palmares": [
      "1 Copa de Europa",
      "3 Ligas",
      "1 Copa del Rey",
      "3 Supercopas de España"
    ],
    "matches_played": 0,
    "points": 0,
    "rebounds": 0,
    "assists": 0,
    "minutes_played": 0,
    "valuation": 0,
    "ppg": 0,
    "rpg": 0,
    "apg": 0,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p2",
    "slug": "walter-samuel-tavares-da-veiga",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/walter-samuel-tavares-da-veiga",
    "firstName": "Walter Samuel",
    "lastName": "Tavares da Veiga",
    "full_name": "Walter Samuel Tavares da Veiga",
    "nickname": "Tavares",
    "dorsal": 22,
    "position": "Pívot",
    "position_demo": "pivot",
    "opta_position": "center",
    "nationality": "Caboverdiano",
    "birth_date": "1992-03-22",
    "birth_place": "Maio (Cabo Verde)",
    "weight": "125 kg.",
    "height": "2,20 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/TAVARES_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": "12/11/2017 Real Madrid 80-84 Barcelona",
    "trajectory": "UB La Palma. LEB Oro. (2011-2012), Herbalife Gran Canaria (2012-2015), Atlanta Hawks (2015-2016), Austin Spurs G-League (2015-2016), Canton Charge G-League (2015-2016), Bakersfield Jam G-League (2015-2016), Raptors 905 G-League (2016-2017), Cleveland Cavaliers (2016-2017), Raptors 905 G-League (2017), Real Madrid (2017- )",
    "trajectory_items": [
      "UB La Palma. LEB Oro. (2011-2012)",
      "Herbalife Gran Canaria (2012-2015)",
      "Atlanta Hawks (2015-2016)",
      "Austin Spurs G-League (2015-2016)",
      "Canton Charge G-League (2015-2016)",
      "Bakersfield Jam G-League (2015-2016)",
      "Raptors 905 G-League (2016-2017)",
      "Cleveland Cavaliers (2016-2017)",
      "Raptors 905 G-League (2017)",
      "Real Madrid (2017- )"
    ],
    "palmares": [
      "2 Copas de Europa",
      "1 Supercopa de Europa",
      "5 Ligas ACB",
      "2 Copas del Rey",
      "6 Supercopas de España",
      "1 MVP Final Four",
      "1 MVP de la Supercopa de la Euroliga",
      "1 MVP de la Final de la ACB",
      "1 MVP de la Supercopa",
      "3 Trofeos Mejor quinteto de la Euroliga",
      "3 Trofeos Mejor quinteto Liga ACB",
      "6 Trofeos Mejor Defensor Liga ACB",
      "3 Trofeos Mejor Defensor Euroliga",
      "1 Mejor Quinteto Eurocup",
      "1 Mejor Defensor G League",
      "1 Mejor quinteto del Afrobasket"
    ],
    "matches_played": 20,
    "points": 172,
    "rebounds": 140,
    "assists": 4,
    "minutes_played": 392,
    "valuation": 276,
    "ppg": 8.6,
    "rpg": 7,
    "apg": 0.2,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 7,
          "points": 37,
          "rebounds": 50,
          "assists": 2,
          "minutes_played": 114,
          "valuation": 79,
          "steals": 3,
          "blocks": 12,
          "ppg": 5.3,
          "rpg": 7.1,
          "apg": 0.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:37.104Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 11,
          "points": 109,
          "rebounds": 76,
          "assists": 1,
          "minutes_played": 227,
          "valuation": 168,
          "steals": 7,
          "blocks": 14,
          "ppg": 9.9,
          "rpg": 6.9,
          "apg": 0.1,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:37.104Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p15",
    "slug": "damian-jones",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/damian-jones",
    "firstName": "Damian",
    "lastName": "Jones",
    "full_name": "Damian Jones",
    "nickname": "Jones",
    "dorsal": 30,
    "position": "Pívot",
    "position_demo": "pivot",
    "opta_position": "center",
    "nationality": null,
    "birth_date": "1995-06-30",
    "birth_place": "Baton Rouge (Estados Unidos)",
    "weight": "109 kg.",
    "height": "2,10 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/JONES_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Universidad de Vanderbilt (2013-2016), Golden State Warriors (2016-2019), Atlanta Hawks (2019-2020), Phoenix Suns (2020-2021), Los Ángeles Lakers (2021), Sacramento Kings (2021-2022), Los Ángeles Lakers (2022-2023), Utah Jazz (2023), Cleveland Cavaliers (2023-2024), Zhejiang Golden Bulls (2024-2026), Vaqueros de Bayamón (2026), Real Madrid (2026- )",
    "trajectory_items": [
      "Universidad de Vanderbilt (2013-2016)",
      "Golden State Warriors (2016-2019)",
      "Atlanta Hawks (2019-2020)",
      "Phoenix Suns (2020-2021)",
      "Los Ángeles Lakers (2021)",
      "Sacramento Kings (2021-2022)",
      "Los Ángeles Lakers (2022-2023)",
      "Utah Jazz (2023)",
      "Cleveland Cavaliers (2023-2024)",
      "Zhejiang Golden Bulls (2024-2026)",
      "Vaqueros de Bayamón (2026)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "2 NBA",
      "1 Liga de Puerto Rico"
    ],
    "matches_played": 16,
    "points": 120,
    "rebounds": 38,
    "assists": 5,
    "minutes_played": 209,
    "valuation": 122,
    "ppg": 7.5,
    "rpg": 2.4,
    "apg": 0.3,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 4,
          "points": 36,
          "rebounds": 12,
          "assists": 1,
          "minutes_played": 57,
          "valuation": 40,
          "steals": 0,
          "blocks": 2,
          "ppg": 9,
          "rpg": 3,
          "apg": 0.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:38.493Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 11,
          "points": 77,
          "rebounds": 23,
          "assists": 3,
          "minutes_played": 138,
          "valuation": 71,
          "steals": 4,
          "blocks": 3,
          "ppg": 7,
          "rpg": 2.1,
          "apg": 0.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:38.493Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  },
  {
    "legacyId": "p19",
    "slug": "olivier-sarr",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/olivier-sarr",
    "firstName": "Olivier",
    "lastName": "Sarr",
    "full_name": "Olivier Sarr",
    "nickname": "Sarr",
    "dorsal": 33,
    "position": "Pívot",
    "position_demo": "pivot",
    "opta_position": "center",
    "nationality": null,
    "birth_date": "1999-02-20",
    "birth_place": "Niort (Francia)",
    "weight": "110 kg.",
    "height": "2,10 m.",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/SARR_CARITA_1500X2000?$Desktop$&fit=wrap&wid=288&hei=384",
    "debut": null,
    "trajectory": "Wake Forest University (2017-2020), University of Kentucky (2020-2021), Oklahoma City Thunder (2021-2024), Oklahoma City Blue (2021-2024), Raptors 905 (2025-2026), Cleveland Charge (2026), Cleveland Cavaliers (2026), Real Madrid (2026- )",
    "trajectory_items": [
      "Wake Forest University (2017-2020)",
      "University of Kentucky (2020-2021)",
      "Oklahoma City Thunder (2021-2024)",
      "Oklahoma City Blue (2021-2024)",
      "Raptors 905 (2025-2026)",
      "Cleveland Charge (2026)",
      "Cleveland Cavaliers (2026)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de Europa",
      "1 NBA G-League"
    ],
    "matches_played": 11,
    "points": 59,
    "rebounds": 31,
    "assists": 4,
    "minutes_played": 122,
    "valuation": 77,
    "ppg": 5.4,
    "rpg": 2.8,
    "apg": 0.4,
    "competition_stats": {
      "liga_endesa": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 7,
          "points": 44,
          "rebounds": 26,
          "assists": 3,
          "minutes_played": 84,
          "valuation": 57,
          "steals": 2,
          "blocks": 7,
          "ppg": 6.3,
          "rpg": 3.7,
          "apg": 0.4,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:41.275Z"
        }
      },
      "euroliga": {
        "stats": {
          "season": "2026-2027",
          "phase": "Temporada regular",
          "matches_played": 3,
          "points": 13,
          "rebounds": 4,
          "assists": 1,
          "minutes_played": 30,
          "valuation": 19,
          "steals": 4,
          "blocks": 0,
          "ppg": 4.3,
          "rpg": 1.3,
          "apg": 0.3,
          "source": "realmadrid.com",
          "updated_at": "2026-11-16T11:22:41.275Z"
        }
      },
      "supercopa_endesa": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      },
      "copa_del_rey": {
        "stats": {
          "season": "2026-2027",
          "matches_played": 0,
          "points": 0,
          "rebounds": 0,
          "assists": 0,
          "minutes_played": 0,
          "valuation": 0,
          "ppg": 0,
          "rpg": 0,
          "apg": 0
        }
      }
    }
  }
];

export const RMB_OFFICIAL_STAFF: RmbOfficialStaffProfile[] = [
  {
    "legacyId": "c1",
    "slug": "pedro-martinez",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/pedro-martinez",
    "full_name": "Pedro Martínez",
    "firstName": "Pedro",
    "lastName": "Martínez",
    "role": "Entrenador",
    "nationality": null,
    "birth_date": "1961-06-29",
    "birth_place": "Barcelona, España",
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/PEDRO%20MARTINEZ_ENTRENADOR_BASKET_SG16034?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "Joventut categorías inferiores (1986-89), Joventut entrenador ayudante (1989-90), Joventut (1990), Manresa (1990-94), Joventut (1994-95), Salamanca (1995-96), Granada (1997-98), Menorca (1999-00), Ourense (2001), Tenerife (2001-02), Gran Canaria (2002-05), Baskonia (2005), Estudiantes (2006-07), Girona (2007-08), Cajasol (2008-09), Gran Canaria (2009-14), Manresa (2014-15), Valencia Basket (2015-17), Baskonia (2017-18), Gran Canaria (2019), Manresa (2019-24), Valencia Basket (2024-26), Real Madrid (2026- )",
    "trajectory_items": [
      "Joventut categorías inferiores (1986-89)",
      "Joventut entrenador ayudante (1989-90)",
      "Joventut (1990)",
      "Manresa (1990-94)",
      "Joventut (1994-95)",
      "Salamanca (1995-96)",
      "Granada (1997-98)",
      "Menorca (1999-00)",
      "Ourense (2001)",
      "Tenerife (2001-02)",
      "Gran Canaria (2002-05)",
      "Baskonia (2005)",
      "Estudiantes (2006-07)",
      "Girona (2007-08)",
      "Cajasol (2008-09)",
      "Gran Canaria (2009-14)",
      "Manresa (2014-15)",
      "Valencia Basket (2015-17)",
      "Baskonia (2017-18)",
      "Gran Canaria (2019)",
      "Manresa (2019-24)",
      "Valencia Basket (2024-26)",
      "Real Madrid (2026- )"
    ],
    "palmares": [
      "1 Supercopa de la Euroliga",
      "2 Ligas ACB",
      "2 Supercopas de España",
      "1 Copa Korac"
    ]
  },
  {
    "legacyId": "c2",
    "slug": "francisco-redondo",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/francisco-redondo",
    "full_name": "Francisco Redondo",
    "firstName": "Francisco",
    "lastName": "Redondo",
    "role": "Entrenador ayudante",
    "nationality": null,
    "birth_date": null,
    "birth_place": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/Paco%20Redondo_CUERPO_TECNICO_BASKET?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "",
    "trajectory_items": [],
    "palmares": []
  },
  {
    "legacyId": "c3",
    "slug": "salva-camps",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/salva-camps",
    "full_name": "Salva Camps",
    "firstName": "Salva",
    "lastName": "Camps",
    "role": "Entrenador ayudante",
    "nationality": null,
    "birth_date": null,
    "birth_place": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/Salva%20Camps_CUERPO_TECNICO_BASKET?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "",
    "trajectory_items": [],
    "palmares": []
  },
  {
    "legacyId": "c4",
    "slug": "isidro-calin",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/isidro-calin",
    "full_name": "Isidoro Calín",
    "firstName": "Isidoro",
    "lastName": "Calín",
    "role": "Entrenador ayudante",
    "nationality": null,
    "birth_date": null,
    "birth_place": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/Isidoro%20Cal%C3%ADn%20_CUERPO_TECNICO_BASKET?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "",
    "trajectory_items": [],
    "palmares": []
  },
  {
    "legacyId": "c5",
    "slug": "david-jimeno",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/david-jimeno",
    "full_name": "David Jimeno",
    "firstName": "David",
    "lastName": "Jimeno",
    "role": "Entrenador ayudante",
    "nationality": null,
    "birth_date": null,
    "birth_place": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/David%20Jimeno%20_CUERPO_TECNICO_BASKET?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "",
    "trajectory_items": [],
    "palmares": []
  },
  {
    "legacyId": "c6",
    "slug": "piti-hurtado",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/piti-hurtado",
    "full_name": "Piti Hurtado",
    "firstName": "Piti",
    "lastName": "Hurtado",
    "role": "Entrenador ayudante",
    "nationality": null,
    "birth_date": null,
    "birth_place": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/Piti%20Hurtado_CUERPO_TECNICO_BASKET?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "",
    "trajectory_items": [],
    "palmares": []
  },
  {
    "legacyId": "c7",
    "slug": "juan-trapero",
    "profile_url": "https://www.realmadrid.com/es-ES/baloncesto/primer-equipo/plantilla/juan-trapero",
    "full_name": "Juan Trapero",
    "firstName": "Juan",
    "lastName": "Trapero",
    "role": "Preparador físico",
    "nationality": null,
    "birth_date": null,
    "birth_place": null,
    "photo_url": "https://assets.realmadrid.com/is/image/realmadrid/juan%20trapero%20_CUERPO_TECNICO_BASKET?$Desktop$&fit=wrap&wid=288&hei=384",
    "trajectory": "",
    "trajectory_items": [],
    "palmares": []
  }
];

export function getOfficialPlayerByLegacyId(legacyId: string): RmbOfficialPlayerProfile | null {
  return RMB_OFFICIAL_PLAYERS.find((p) => p.legacyId === legacyId) ?? null;
}

export function getOfficialPlayerBySlug(slug: string): RmbOfficialPlayerProfile | null {
  const key = slug.trim().toLowerCase();
  if (key === 'max-shulga') {
    return RMB_OFFICIAL_PLAYERS.find((p) => p.slug === 'maksym-shulga') ?? null;
  }
  return RMB_OFFICIAL_PLAYERS.find((p) => p.slug === key) ?? null;
}

export function getOfficialStaffByLegacyId(legacyId: string): RmbOfficialStaffProfile | null {
  return RMB_OFFICIAL_STAFF.find((s) => s.legacyId === legacyId) ?? null;
}

export function getOfficialStaffBySlug(slug: string): RmbOfficialStaffProfile | null {
  const key = slug.trim().toLowerCase();
  if (!key) return null;
  return RMB_OFFICIAL_STAFF.find((s) => s.slug === key) ?? null;
}

function normStaffName(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function getOfficialStaffByName(fullName: string): RmbOfficialStaffProfile | null {
  const key = normStaffName(fullName);
  if (!key) return null;
  return RMB_OFFICIAL_STAFF.find((s) => normStaffName(s.full_name) === key) ?? null;
}
