var APP_DATA = {
  "scenes": [
    {
      "id": "0-1_foyer",
      "name": "1_FOYER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.005763714100197603,
        "pitch": -0.008257088417082059,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.004920478017433894,
          "pitch": 0.17544410689404444,
          "rotation": 4.71238898038469,
          "target": "1-2_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-2_hallway",
      "name": "2_HALLWAY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": 0.8052832151277904,
          "pitch": 0.07705297572625014,
          "rotation": 1.5707963267948966,
          "target": "0-1_foyer"
        },
        {
          "yaw": -0.1758123405847467,
          "pitch": 0.10023454109342822,
          "rotation": 4.71238898038469,
          "target": "2-3_greatroom"
        },
        {
          "yaw": 0.0797715279940352,
          "pitch": 0.10366209803923354,
          "rotation": 7.0685834705770345,
          "target": "7-8_stair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-3_greatroom",
      "name": "3_GREATROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.024343277400793895,
        "pitch": -0.020015649935373858,
        "fov": 1.102380040070462
      },
      "linkHotspots": [
        {
          "yaw": 0.3211686871611441,
          "pitch": 0.1474424606427931,
          "rotation": 10.210176124166829,
          "target": "3-4_greatroom-2"
        },
        {
          "yaw": -1.3121817001476135,
          "pitch": 0.07379447336396439,
          "rotation": 6.283185307179586,
          "target": "1-2_hallway"
        },
        {
          "yaw": 0.7098967348037171,
          "pitch": 0.07878528736718948,
          "rotation": 7.853981633974483,
          "target": "6-7_dining"
        },
        {
          "yaw": 1.382946341439352,
          "pitch": 0.1473223118877236,
          "rotation": 1.5707963267948966,
          "target": "4-5_kitchen"
        },
        {
          "yaw": 1.6016924849682495,
          "pitch": 0.25758109443583166,
          "rotation": 13.351768777756625,
          "target": "7-8_stair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-4_greatroom-2",
      "name": "4_GREATROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.8158934217669128
      },
      "linkHotspots": [
        {
          "yaw": -0.49879306093108866,
          "pitch": 0.08461022804513973,
          "rotation": 0,
          "target": "1-2_hallway"
        },
        {
          "yaw": -1.223702843246052,
          "pitch": 0.22469942336041626,
          "rotation": 6.283185307179586,
          "target": "7-8_stair"
        },
        {
          "yaw": -1.6836819475588385,
          "pitch": 0.17487246051151928,
          "rotation": 4.71238898038469,
          "target": "4-5_kitchen"
        },
        {
          "yaw": -2.2327427924787884,
          "pitch": 0.09150327389462731,
          "rotation": 9.42477796076938,
          "target": "5-6_kitchen-2"
        },
        {
          "yaw": 3.0849866694742296,
          "pitch": 0.1556114477723618,
          "rotation": 3.141592653589793,
          "target": "6-7_dining"
        },
        {
          "yaw": -0.610052003728498,
          "pitch": 0.21415710255461207,
          "rotation": 1.5707963267948966,
          "target": "2-3_greatroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-5_kitchen",
      "name": "5_KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.030101755813522
      },
      "linkHotspots": [
        {
          "yaw": 0.24943626720226142,
          "pitch": 0.08596868036967464,
          "rotation": 3.141592653589793,
          "target": "5-6_kitchen-2"
        },
        {
          "yaw": -3.1405147503346313,
          "pitch": 0.11334803694978035,
          "rotation": 0,
          "target": "1-2_hallway"
        },
        {
          "yaw": -0.9223101354751879,
          "pitch": 0.14917845583835643,
          "rotation": 7.853981633974483,
          "target": "6-7_dining"
        },
        {
          "yaw": -1.4912562643835763,
          "pitch": 0.19664080467379108,
          "rotation": 4.71238898038469,
          "target": "3-4_greatroom-2"
        },
        {
          "yaw": 1.4693910533020187,
          "pitch": 0.18907159515672944,
          "rotation": 0.7853981633974483,
          "target": "8-9_landing-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-6_kitchen-2",
      "name": "6_KITCHEN 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.0818511297576876
      },
      "linkHotspots": [
        {
          "yaw": -1.8577139643243736,
          "pitch": 0.09574418257898998,
          "rotation": 1.5707963267948966,
          "target": "6-7_dining"
        },
        {
          "yaw": -2.7935332312619447,
          "pitch": 0.3403436609183359,
          "rotation": 4.71238898038469,
          "target": "7-8_stair"
        },
        {
          "yaw": -2.966055516304852,
          "pitch": 0.0975160406791602,
          "rotation": 0,
          "target": "1-2_hallway"
        },
        {
          "yaw": -2.7512727066142197,
          "pitch": 0.12845446243721526,
          "rotation": 1.5707963267948966,
          "target": "2-3_greatroom"
        },
        {
          "yaw": -2.17667731531229,
          "pitch": 0.12710059259638484,
          "rotation": 4.71238898038469,
          "target": "3-4_greatroom-2"
        },
        {
          "yaw": -2.2775776362395774,
          "pitch": 0.37737205176360966,
          "rotation": 3.141592653589793,
          "target": "4-5_kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-7_dining",
      "name": "7_DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.036722783216745825,
        "pitch": 0.012164033577946043,
        "fov": 0.8263260808817
      },
      "linkHotspots": [
        {
          "yaw": 1.643374852390152,
          "pitch": 0.26959030577708987,
          "rotation": 0,
          "target": "7-8_stair"
        },
        {
          "yaw": 1.1775407826180704,
          "pitch": 0.0683977433799452,
          "rotation": 9.42477796076938,
          "target": "4-5_kitchen"
        },
        {
          "yaw": 0.7684863584463049,
          "pitch": 0.06024587700024142,
          "rotation": 4.71238898038469,
          "target": "5-6_kitchen-2"
        },
        {
          "yaw": 1.6423729711499355,
          "pitch": 0.06947571557623355,
          "rotation": 0.7853981633974483,
          "target": "8-9_landing-1"
        },
        {
          "yaw": -2.9260111395360973,
          "pitch": 0.3135487842857927,
          "rotation": 10.995574287564278,
          "target": "3-4_greatroom-2"
        },
        {
          "yaw": 2.1453174760548066,
          "pitch": 0.21170406804398567,
          "rotation": 1.5707963267948966,
          "target": "2-3_greatroom"
        },
        {
          "yaw": 2.57595881420289,
          "pitch": 0.04976717968126465,
          "rotation": 0,
          "target": "1-2_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-8_stair",
      "name": "8_STAIR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9847167616624058
      },
      "linkHotspots": [
        {
          "yaw": 0.014284523851058495,
          "pitch": 0.06418992842804094,
          "rotation": 0.7853981633974483,
          "target": "8-9_landing-1"
        },
        {
          "yaw": 1.2005061977301654,
          "pitch": 0.0742033509423905,
          "rotation": 1.5707963267948966,
          "target": "1-2_hallway"
        },
        {
          "yaw": 3.043672993436841,
          "pitch": 0.15741702689324555,
          "rotation": 4.71238898038469,
          "target": "3-4_greatroom-2"
        },
        {
          "yaw": -2.2357352340156442,
          "pitch": 0.29508214117423215,
          "rotation": 7.0685834705770345,
          "target": "6-7_dining"
        },
        {
          "yaw": -0.7569502821290062,
          "pitch": 0.1863162850468374,
          "rotation": 4.71238898038469,
          "target": "4-5_kitchen"
        },
        {
          "yaw": -1.1032206965266624,
          "pitch": 0.07540775853778214,
          "rotation": 0,
          "target": "5-6_kitchen-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-9_landing-1",
      "name": "9_LANDING 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0421659947589994,
          "pitch": -0.07749562672121257,
          "rotation": 0.7853981633974483,
          "target": "9-10_landing-2"
        },
        {
          "yaw": 1.549511839688332,
          "pitch": 0.7834784299960962,
          "rotation": 3.141592653589793,
          "target": "7-8_stair"
        },
        {
          "yaw": 1.0465070500670919,
          "pitch": 0.4342757681483356,
          "rotation": 0,
          "target": "2-3_greatroom"
        },
        {
          "yaw": 1.8270525424171113,
          "pitch": 0.24458716450611817,
          "rotation": 1.5707963267948966,
          "target": "6-7_dining"
        },
        {
          "yaw": 1.4372589588422757,
          "pitch": 0.3629896094727414,
          "rotation": 4.71238898038469,
          "target": "3-4_greatroom-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-10_landing-2",
      "name": "10_LANDING 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.05545730435772711,
          "pitch": -0.20334611369599287,
          "rotation": 4.71238898038469,
          "target": "11-12_upstair-2"
        },
        {
          "yaw": 0.28921455002162055,
          "pitch": -0.19950371225073127,
          "rotation": 3.141592653589793,
          "target": "10-11_upstair"
        },
        {
          "yaw": 1.403936325771042,
          "pitch": 0.3822953778538434,
          "rotation": 3.141592653589793,
          "target": "8-9_landing-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-11_upstair",
      "name": "11_UPSTAIR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.0010780209439751332,
        "pitch": 0.0013149525226179293,
        "fov": 0.9871717948797722
      },
      "linkHotspots": [
        {
          "yaw": -0.18004808934236038,
          "pitch": 0.12442181249046236,
          "rotation": 4.71238898038469,
          "target": "11-12_upstair-2"
        },
        {
          "yaw": -0.46381008860691075,
          "pitch": 0.11214328487843872,
          "rotation": 0,
          "target": "13-14_laundry"
        },
        {
          "yaw": 0.33368731509032834,
          "pitch": 0.12653397973906522,
          "rotation": 4.71238898038469,
          "target": "12-13-bonus-room"
        },
        {
          "yaw": 0.8942341461821819,
          "pitch": 0.11081634056933609,
          "rotation": 1.5707963267948966,
          "target": "19-20_primary-bed-room"
        },
        {
          "yaw": -2.826223356510278,
          "pitch": 0.8251189546762596,
          "rotation": 3.141592653589793,
          "target": "9-10_landing-2"
        },
        {
          "yaw": 1.9360641238441954,
          "pitch": 0.8943132200198249,
          "rotation": 3.9269908169872414,
          "target": "8-9_landing-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-12_upstair-2",
      "name": "12_UPSTAIR 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.2707347615417994,
          "pitch": 0.3696341864276711,
          "rotation": 3.141592653589793,
          "target": "9-10_landing-2"
        },
        {
          "yaw": 0.20858610346984463,
          "pitch": 0.32558562512597433,
          "rotation": 1.5707963267948966,
          "target": "13-14_laundry"
        },
        {
          "yaw": 0.06161556293356796,
          "pitch": 0.14897168197168043,
          "rotation": 1.5707963267948966,
          "target": "14-15_vanity"
        },
        {
          "yaw": -2.8855821426031127,
          "pitch": 0.15805523427533252,
          "rotation": 0,
          "target": "19-20_primary-bed-room"
        },
        {
          "yaw": 1.9635953358885345,
          "pitch": 0.1823406647817336,
          "rotation": 4.71238898038469,
          "target": "12-13-bonus-room"
        },
        {
          "yaw": -0.10632457064755307,
          "pitch": 0.1528441676387029,
          "rotation": 4.71238898038469,
          "target": "15-16_bedroom-3"
        },
        {
          "yaw": -0.020596795776890886,
          "pitch": 0.042246352743550375,
          "rotation": 0,
          "target": "17-18_bedroom-2"
        },
        {
          "yaw": -0.7353214221236293,
          "pitch": 0.17112823791542198,
          "rotation": 1.5707963267948966,
          "target": "10-11_upstair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-13-bonus-room",
      "name": "13-BONUS ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.008055365778435686,
        "pitch": 0,
        "fov": 1.1959516058118287
      },
      "linkHotspots": [
        {
          "yaw": -0.568569057619122,
          "pitch": 0.1573365065895409,
          "rotation": 7.0685834705770345,
          "target": "11-12_upstair-2"
        },
        {
          "yaw": -1.004333479920506,
          "pitch": 0.12124051913818867,
          "rotation": 3.141592653589793,
          "target": "9-10_landing-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-14_laundry",
      "name": "14_LAUNDRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.563857456183097,
          "pitch": 0.20797111908419197,
          "rotation": 4.71238898038469,
          "target": "10-11_upstair"
        },
        {
          "yaw": 1.1970557266818211,
          "pitch": 0.05922175484218961,
          "rotation": 3.141592653589793,
          "target": "12-13-bonus-room"
        },
        {
          "yaw": 1.9078906802567168,
          "pitch": 0.20816560988880894,
          "rotation": 0,
          "target": "19-20_primary-bed-room"
        },
        {
          "yaw": -1.4802429474998249,
          "pitch": -0.007304431069394823,
          "rotation": 0,
          "target": "17-18_bedroom-2"
        },
        {
          "yaw": -1.683547266783906,
          "pitch": 0.17977470011632057,
          "rotation": 4.71238898038469,
          "target": "15-16_bedroom-3"
        },
        {
          "yaw": -1.3386964335069305,
          "pitch": 0.17823238694243138,
          "rotation": 1.5707963267948966,
          "target": "14-15_vanity"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-15_vanity",
      "name": "15_VANITY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4983181823174023,
          "pitch": 0.3168609793192463,
          "rotation": 0,
          "target": "15-16_bedroom-3"
        },
        {
          "yaw": 0.9783143335361331,
          "pitch": 0.3319808792648544,
          "rotation": 4.71238898038469,
          "target": "11-12_upstair-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-16_bedroom-3",
      "name": "16_BEDROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1516753976776855,
          "pitch": 0.29084826421158283,
          "rotation": 7.853981633974483,
          "target": "11-12_upstair-2"
        },
        {
          "yaw": -1.5182945726167372,
          "pitch": 0.29004069571312385,
          "rotation": 4.71238898038469,
          "target": "16-17_bedroom-3-closet"
        },
        {
          "yaw": -1.3231687439850077,
          "pitch": 0.2935771314735369,
          "rotation": 0,
          "target": "14-15_vanity"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-17_bedroom-3-closet",
      "name": "17_BEDROOM 3 CLOSET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7243046997395677,
          "pitch": 0.31493655442385204,
          "rotation": 1.5707963267948966,
          "target": "15-16_bedroom-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-18_bedroom-2",
      "name": "18_BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4525988100706169,
          "pitch": 0.1521405548223349,
          "rotation": 0,
          "target": "11-12_upstair-2"
        },
        {
          "yaw": 1.2483972159104777,
          "pitch": 0.25453082863231735,
          "rotation": 4.71238898038469,
          "target": "14-15_vanity"
        },
        {
          "yaw": -1.3463225750163996,
          "pitch": 0.197700514629366,
          "rotation": 4.71238898038469,
          "target": "18-19_bedroom-2-closet"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-19_bedroom-2-closet",
      "name": "19_BEDROOM 2 CLOSET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7412002619134626,
          "pitch": 0.18049511549623531,
          "rotation": 4.71238898038469,
          "target": "17-18_bedroom-2"
        },
        {
          "yaw": -1.0124056011646054,
          "pitch": 0.15224253882708005,
          "rotation": 0,
          "target": "11-12_upstair-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-20_primary-bed-room",
      "name": "20_PRIMARY BED ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4401014748987961,
          "pitch": 0.14869320653006923,
          "rotation": 0,
          "target": "11-12_upstair-2"
        },
        {
          "yaw": 1.510920713052693,
          "pitch": 0.4126192804654618,
          "rotation": 1.5707963267948966,
          "target": "20-21_walk-in-closet"
        },
        {
          "yaw": -1.4843134452506312,
          "pitch": 0.13982062478378054,
          "rotation": 4.71238898038469,
          "target": "22-23_ensuite"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-21_walk-in-closet",
      "name": "21_WALK IN CLOSET",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3900591270580378
      },
      "linkHotspots": [
        {
          "yaw": -2.9533598522920688,
          "pitch": 0.2826591204630944,
          "rotation": 0,
          "target": "22-23_ensuite"
        },
        {
          "yaw": -0.8899258928676765,
          "pitch": 0.05179874741421564,
          "rotation": 4.71238898038469,
          "target": "19-20_primary-bed-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "21-22_ensuite-bath",
      "name": "22_ENSUITE BATH",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7667660553448705,
          "pitch": 0.1778366409278238,
          "rotation": 1.5707963267948966,
          "target": "22-23_ensuite"
        },
        {
          "yaw": -0.7660435684342755,
          "pitch": 0.16382289849001985,
          "rotation": 4.71238898038469,
          "target": "20-21_walk-in-closet"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "22-23_ensuite",
      "name": "23_ENSUITE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.8557427781576887,
          "pitch": 0.21049098306059122,
          "rotation": 1.5707963267948966,
          "target": "19-20_primary-bed-room"
        },
        {
          "yaw": -0.9255579543095074,
          "pitch": 0.14399102280306586,
          "rotation": 10.210176124166829,
          "target": "21-22_ensuite-bath"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "23-24_basement-greatroom",
      "name": "24_BASEMENT GREATROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.5362841222271433,
          "pitch": 0.05573266609617811,
          "rotation": 0,
          "target": "25-26_basement-bedroom"
        },
        {
          "yaw": 1.9351439446494334,
          "pitch": 0.05290338674930872,
          "rotation": 0,
          "target": "26-27_basement-bath"
        },
        {
          "yaw": -1.2056471568259717,
          "pitch": -0.03490907340428251,
          "rotation": 0,
          "target": "24-25_basement-kitchen"
        },
        {
          "yaw": 2.5318444348020392,
          "pitch": 0.017839204958363553,
          "rotation": 0,
          "target": "2-3_greatroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "24-25_basement-kitchen",
      "name": "25_BASEMENT KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.680662129081819,
          "pitch": 0.21755091836151585,
          "rotation": 9.42477796076938,
          "target": "23-24_basement-greatroom"
        },
        {
          "yaw": -2.8903149529800576,
          "pitch": 0.07788112918454715,
          "rotation": 0,
          "target": "25-26_basement-bedroom"
        },
        {
          "yaw": -2.6910233491353566,
          "pitch": 0.07262436596971611,
          "rotation": 0,
          "target": "26-27_basement-bath"
        },
        {
          "yaw": -2.487880983117968,
          "pitch": 0.06922991042546656,
          "rotation": 0,
          "target": "2-3_greatroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "25-26_basement-bedroom",
      "name": "26_BASEMENT BEDROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.8359701093639575,
          "pitch": 0.14241335303385227,
          "rotation": 1.5707963267948966,
          "target": "23-24_basement-greatroom"
        },
        {
          "yaw": 2.7557023953005517,
          "pitch": 0.10138136076053073,
          "rotation": 0,
          "target": "2-3_greatroom"
        },
        {
          "yaw": -2.491175426705901,
          "pitch": 0.10526432673658093,
          "rotation": 12.566370614359176,
          "target": "24-25_basement-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "26-27_basement-bath",
      "name": "27_BASEMENT BATH",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.042255792633243416,
        "pitch": 0.008724927930094495,
        "fov": 1.195953095338447
      },
      "linkHotspots": [
        {
          "yaw": 1.258742613165552,
          "pitch": 0.30430809518562185,
          "rotation": 0.7853981633974483,
          "target": "23-24_basement-greatroom"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "BIRKLEY HOME 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
