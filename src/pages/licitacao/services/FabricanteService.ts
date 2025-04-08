import { createScopedApi } from "@/utils/Api"
import { FabricanteApiList } from "../types/FabricanteTypes";

const PREFIX = '/licitacao-checklist/api/v1';

const licitacaoApi = createScopedApi(PREFIX);

class FabricanteService {
    list = () => {

        return Promise.resolve({data: [
            {
                "fabricanteId": "290201",
                "laboratorio": "3M",
                "fabricanteNome": "3M DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "3M"
            },
            {
                "fabricanteId": "352492",
                "laboratorio": "301116",
                "fabricanteNome": "ABBOTT DIAGNOSTICOS RAPIDOS S A",
                "fabricanteNomeAbreviado": "301116"
            },
            {
                "fabricanteId": "290256",
                "laboratorio": "ABBOTT LAB",
                "fabricanteNome": "ABBOTT LABORATORIOS BRASIL LTDA",
                "fabricanteNomeAbreviado": "ABBOTT LAB"
            },
            {
                "fabricanteId": "158730",
                "laboratorio": "ABBOTT- V",
                "fabricanteNome": "ABBOTT LABORATORIOS BRASIL LTDA",
                "fabricanteNomeAbreviado": "ABBOTT- V"
            },
            {
                "fabricanteId": "1001",
                "laboratorio": "ABBOTT",
                "fabricanteNome": "ABBOTT LABORATORIOS DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "ABBOTT"
            },
            {
                "fabricanteId": "150853",
                "laboratorio": "ABBVIE - GO",
                "fabricanteNome": "ABBVIE FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "ABBVIE - GO"
            },
            {
                "fabricanteId": "468419",
                "laboratorio": "301442",
                "fabricanteNome": "ABBVIE FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "301442"
            },
            {
                "fabricanteId": "1006",
                "laboratorio": "ACHE",
                "fabricanteNome": "ACHE LABORATORIOS FARMACEUTICOS SA",
                "fabricanteNomeAbreviado": "ACHE"
            },
            {
                "fabricanteId": "314604",
                "laboratorio": "300967",
                "fabricanteNome": "ACHE LABORATORIOS FARMACEUTICOS SA",
                "fabricanteNomeAbreviado": "300967"
            },
            {
                "fabricanteId": "20955",
                "laboratorio": "ACTELION",
                "fabricanteNome": "ACTELION PHARMACEUTICALS DO BRASIL",
                "fabricanteNomeAbreviado": "ACTELION"
            },
            {
                "fabricanteId": "1034",
                "laboratorio": "ZODIAC",
                "fabricanteNome": "ADIUM S.A",
                "fabricanteNomeAbreviado": "ZODIAC"
            },
            {
                "fabricanteId": "350066",
                "laboratorio": "301085",
                "fabricanteNome": "ALCON BRASIL CUIDADOS COM A SAUDE L",
                "fabricanteNomeAbreviado": "301085"
            },
            {
                "fabricanteId": "290085",
                "laboratorio": "ALCON01",
                "fabricanteNome": "ALCON LABORATORIOS DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "ALCON01"
            },
            {
                "fabricanteId": "254299",
                "laboratorio": "AMGEN - SP",
                "fabricanteNome": "AMGEN BIOTECNOLOGIA DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "AMGEN - SP"
            },
            {
                "fabricanteId": "376310",
                "laboratorio": "301217",
                "fabricanteNome": "ANTIBIOTICOS DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "301217"
            },
            {
                "fabricanteId": "149620",
                "laboratorio": "APSEN - SP",
                "fabricanteNome": "APSEN FARMACEUTICA S/A",
                "fabricanteNomeAbreviado": "APSEN - SP"
            },
            {
                "fabricanteId": "113291",
                "laboratorio": "ASPEN PHARMA",
                "fabricanteNome": "ASPEN PHARMA INDUSTRIA FARMACEUTICA",
                "fabricanteNomeAbreviado": "ASPEN PHARMA"
            },
            {
                "fabricanteId": "126867",
                "laboratorio": "ASTELLAS II",
                "fabricanteNome": "ASTELLAS FARMA BRASIL IMP DIST LTDA",
                "fabricanteNomeAbreviado": "ASTELLAS II"
            },
            {
                "fabricanteId": "64507",
                "laboratorio": "ASTELLAS",
                "fabricanteNome": "ASTELLAS FARMA BRASIL IMP DIST LTDA",
                "fabricanteNomeAbreviado": "ASTELLAS"
            },
            {
                "fabricanteId": "1012",
                "laboratorio": "ASTRAZENECA",
                "fabricanteNome": "ASTRAZENECA DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "ASTRAZENECA"
            },
            {
                "fabricanteId": "20059",
                "laboratorio": "BAYER II",
                "fabricanteNome": "BAYER S A",
                "fabricanteNomeAbreviado": "BAYER II"
            },
            {
                "fabricanteId": "347378",
                "laboratorio": "301055",
                "fabricanteNome": "BAYER S A",
                "fabricanteNomeAbreviado": "301055"
            },
            {
                "fabricanteId": "17384",
                "laboratorio": "BAYER",
                "fabricanteNome": "BAYER S/A",
                "fabricanteNomeAbreviado": "BAYER"
            },
            {
                "fabricanteId": "37387",
                "laboratorio": "IPSEN",
                "fabricanteNome": "BEAUFOUR IPSEN FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "IPSEN"
            },
            {
                "fabricanteId": "81938",
                "laboratorio": "IPSEN-SC",
                "fabricanteNome": "BEAUFOUR IPSEN FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "IPSEN-SC"
            },
            {
                "fabricanteId": "323118",
                "laboratorio": "301003",
                "fabricanteNome": "BESINS HEALTHCARE BRASIL COM DIST M",
                "fabricanteNomeAbreviado": "301003"
            },
            {
                "fabricanteId": "24598",
                "laboratorio": "BIOGEN",
                "fabricanteNome": "BIOGEN IDEC  BRASIL PROD FARMC LTDA",
                "fabricanteNomeAbreviado": "BIOGEN"
            },
            {
                "fabricanteId": "70057",
                "laboratorio": "BIOGEN II",
                "fabricanteNome": "BIOGEN IDEC BRASIL PROD FARMC LTDA",
                "fabricanteNomeAbreviado": "BIOGEN II"
            },
            {
                "fabricanteId": "374494",
                "laboratorio": "301225",
                "fabricanteNome": "BIOLAB SANUS FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "301225"
            },
            {
                "fabricanteId": "337851",
                "laboratorio": "BIOMM S.A",
                "fabricanteNome": "BIOMM SA",
                "fabricanteNomeAbreviado": "BIOMM S.A"
            },
            {
                "fabricanteId": "383956",
                "laboratorio": "301255",
                "fabricanteNome": "BIOMM SA",
                "fabricanteNomeAbreviado": "301255"
            },
            {
                "fabricanteId": "407234",
                "laboratorio": "301316",
                "fabricanteNome": "BIOPAS BRASIL PRODUTOS FARMACEUTICO",
                "fabricanteNomeAbreviado": "301316"
            },
            {
                "fabricanteId": "32148",
                "laboratorio": "BIOSINTETICA",
                "fabricanteNome": "BIOSINTETICA FARM LTDA",
                "fabricanteNomeAbreviado": "BIOSINTETICA"
            },
            {
                "fabricanteId": "322740",
                "laboratorio": "301000",
                "fabricanteNome": "BLANVER FARMOQUIMICA E FARMA S A",
                "fabricanteNomeAbreviado": "301000"
            },
            {
                "fabricanteId": "429973",
                "laboratorio": "301365",
                "fabricanteNome": "BLANVER FARMOQUIMICA E FARMACEUTICA",
                "fabricanteNomeAbreviado": "301365"
            },
            {
                "fabricanteId": "32614",
                "laboratorio": "BLAUSIEGEL I",
                "fabricanteNome": "BLAU FARMACEUTICA S.A.",
                "fabricanteNomeAbreviado": "BLAUSIEGEL I"
            },
            {
                "fabricanteId": "32852",
                "laboratorio": "BOEHRINGER",
                "fabricanteNome": "BOEHRINGER INGELHEIM BR Q FAR LTDA",
                "fabricanteNomeAbreviado": "BOEHRINGER"
            },
            {
                "fabricanteId": "33591",
                "laboratorio": "BOEHRINGERII",
                "fabricanteNome": "BOEHRINGER INGELHEIM DO BRASIL QUIM",
                "fabricanteNomeAbreviado": "BOEHRINGERII"
            },
            {
                "fabricanteId": "301069",
                "laboratorio": "BRISTOL02",
                "fabricanteNome": "BRISTOL MYERS SQUIBB FARMACEUTICA L",
                "fabricanteNomeAbreviado": "BRISTOL02"
            },
            {
                "fabricanteId": "91247",
                "laboratorio": "BRISTOL II",
                "fabricanteNome": "BRISTOL-MYERS SQUIBB FARMACEUTICA S",
                "fabricanteNomeAbreviado": "BRISTOL II"
            },
            {
                "fabricanteId": "51989",
                "laboratorio": "BRL",
                "fabricanteNome": "BRL DISTRIBUIDORA DE VACINAS LTDA",
                "fabricanteNomeAbreviado": "BRL"
            },
            {
                "fabricanteId": "310978",
                "laboratorio": "300965",
                "fabricanteNome": "CELGENE BRASIL PRODS FARMACEUTICOS",
                "fabricanteNomeAbreviado": "300965"
            },
            {
                "fabricanteId": "311941",
                "laboratorio": "300966",
                "fabricanteNome": "CELGENE BRASIL PRODS FARMACEUTICOS",
                "fabricanteNomeAbreviado": "300966"
            },
            {
                "fabricanteId": "173976",
                "laboratorio": "MIP BR FARMA",
                "fabricanteNome": "CELLERA CONSUMO LTDA",
                "fabricanteNomeAbreviado": "MIP BR FARMA"
            },
            {
                "fabricanteId": "355216",
                "laboratorio": "CELLTRION",
                "fabricanteNome": "CELLTRION HEALTHCARE DIST DE PROD F",
                "fabricanteNomeAbreviado": "CELLTRION"
            },
            {
                "fabricanteId": "453336",
                "laboratorio": "301416",
                "fabricanteNome": "CIPLA BRASIL IMPORT E DIST DE MED L",
                "fabricanteNomeAbreviado": "301416"
            },
            {
                "fabricanteId": "355930",
                "laboratorio": "228796",
                "fabricanteNome": "CIRURGICA FERNANDES COM MAT CIR E H",
                "fabricanteNomeAbreviado": "228796"
            },
            {
                "fabricanteId": "61897",
                "laboratorio": "COLLECT",
                "fabricanteNome": "COLLECT IMPORTACAO E COMERCIO LTDA",
                "fabricanteNomeAbreviado": "COLLECT"
            },
            {
                "fabricanteId": "383017",
                "laboratorio": "301245",
                "fabricanteNome": "CRISTALIA PRODS QUIMICOS FARMACEUT",
                "fabricanteNomeAbreviado": "301245"
            },
            {
                "fabricanteId": "429763",
                "laboratorio": "230515",
                "fabricanteNome": "CRISTALIA PRODUTOS QUIMICOS FARMA L",
                "fabricanteNomeAbreviado": "230515"
            },
            {
                "fabricanteId": "451030",
                "laboratorio": "301415",
                "fabricanteNome": "CSL BEHRING COM DE PROD FARMA LTDA",
                "fabricanteNomeAbreviado": "301415"
            },
            {
                "fabricanteId": "21361",
                "laboratorio": "BEHRING II",
                "fabricanteNome": "CSL BEHRING COM DE PROD FARMACEUTIC",
                "fabricanteNomeAbreviado": "BEHRING II"
            },
            {
                "fabricanteId": "461477",
                "laboratorio": "301441",
                "fabricanteNome": "CSL BEHRING COMERCIO DE PROD FARMA",
                "fabricanteNomeAbreviado": "301441"
            },
            {
                "fabricanteId": "300286",
                "laboratorio": "CSL BEHRING",
                "fabricanteNome": "CSL BEHRING COMERCIO DE PRODS FARM",
                "fabricanteNomeAbreviado": "CSL BEHRING"
            },
            {
                "fabricanteId": "82596",
                "laboratorio": "DAIICHI",
                "fabricanteNome": "DAIICHI SANKYO BR FARM LT",
                "fabricanteNomeAbreviado": "DAIICHI"
            },
            {
                "fabricanteId": "294617",
                "laboratorio": "MELORA",
                "fabricanteNome": "DIVCOM S A",
                "fabricanteNomeAbreviado": "MELORA"
            },
            {
                "fabricanteId": "324106",
                "laboratorio": "301006",
                "fabricanteNome": "DR REDDYS FARMACEUTICA DO BRASIL LT",
                "fabricanteNomeAbreviado": "301006"
            },
            {
                "fabricanteId": "489726",
                "laboratorio": "301485",
                "fabricanteNome": "EASELABS LABORATORIO FARMACEUTICO L",
                "fabricanteNomeAbreviado": "301485"
            },
            {
                "fabricanteId": "163624",
                "laboratorio": "EISAI",
                "fabricanteNome": "EISAI LAB LTDA",
                "fabricanteNomeAbreviado": "EISAI"
            },
            {
                "fabricanteId": "1017",
                "laboratorio": "ELI LILLY",
                "fabricanteNome": "ELI LILLY DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "ELI LILLY"
            },
            {
                "fabricanteId": "21771",
                "laboratorio": "EMS S/A",
                "fabricanteNome": "EMS S A",
                "fabricanteNomeAbreviado": "EMS S/A"
            },
            {
                "fabricanteId": "46664",
                "laboratorio": "EURL",
                "fabricanteNome": "EUROFARMA LABORATORIOS S A",
                "fabricanteNomeAbreviado": "EURL"
            },
            {
                "fabricanteId": "298884",
                "laboratorio": "EUROFARMA01",
                "fabricanteNome": "EUROFARMA LABORATORIOS S.A.",
                "fabricanteNomeAbreviado": "EUROFARMA01"
            },
            {
                "fabricanteId": "27355",
                "laboratorio": "EUROFARMAIII",
                "fabricanteNome": "EUROFARMA LABORATORIOS SA",
                "fabricanteNomeAbreviado": "EUROFARMAIII"
            },
            {
                "fabricanteId": "1018",
                "laboratorio": "EUROFARMA",
                "fabricanteNome": "EUROFARMA LABORATORIOS SA",
                "fabricanteNomeAbreviado": "EUROFARMA"
            },
            {
                "fabricanteId": "21423",
                "laboratorio": "EVOLABIS",
                "fabricanteNome": "EVOLABIS PROD.FARMACEUTICOS LTDA",
                "fabricanteNomeAbreviado": "EVOLABIS"
            },
            {
                "fabricanteId": "509366",
                "laboratorio": "301521",
                "fabricanteNome": "FARMARIN INDUSTRIA E COMERCIO LTDA",
                "fabricanteNomeAbreviado": "301521"
            },
            {
                "fabricanteId": "34482",
                "laboratorio": "FARMOQUIMICA",
                "fabricanteNome": "FARMOQUIMICA S A",
                "fabricanteNomeAbreviado": "FARMOQUIMICA"
            },
            {
                "fabricanteId": "318377",
                "laboratorio": "300985",
                "fabricanteNome": "FUNDACAO ATAULPHO DE PAIVA",
                "fabricanteNomeAbreviado": "300985"
            },
            {
                "fabricanteId": "37385",
                "laboratorio": "GALDERMA",
                "fabricanteNome": "GALDERMA BRASIL LTDA",
                "fabricanteNomeAbreviado": "GALDERMA"
            },
            {
                "fabricanteId": "323422",
                "laboratorio": "301005",
                "fabricanteNome": "GALDERMA DISTRIBUIDORA DO BRASIL LT",
                "fabricanteNomeAbreviado": "301005"
            },
            {
                "fabricanteId": "17061",
                "laboratorio": "GENZYME",
                "fabricanteNome": "GENZYME DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "GENZYME"
            },
            {
                "fabricanteId": "162476",
                "laboratorio": "GERMED",
                "fabricanteNome": "GERMED FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "GERMED"
            },
            {
                "fabricanteId": "458775",
                "laboratorio": "301421",
                "fabricanteNome": "GILEAD SCIENCES FARMACEUTICA DO BRA",
                "fabricanteNomeAbreviado": "301421"
            },
            {
                "fabricanteId": "458909",
                "laboratorio": "301436",
                "fabricanteNome": "GILEAD SCIENCES FARMACEUTICA DO BRA",
                "fabricanteNomeAbreviado": "301436"
            },
            {
                "fabricanteId": "323028",
                "laboratorio": "301001",
                "fabricanteNome": "GLAXOSMITHKLINE BRASIL LTDA",
                "fabricanteNomeAbreviado": "301001"
            },
            {
                "fabricanteId": "1004",
                "laboratorio": "GLAXO",
                "fabricanteNome": "GLAXOSMITHKLINE BRASIL LTDA",
                "fabricanteNomeAbreviado": "GLAXO"
            },
            {
                "fabricanteId": "50835",
                "laboratorio": "GLAXO II",
                "fabricanteNome": "GLAXOSMITHKLINE BRASIL LTDA",
                "fabricanteNomeAbreviado": "GLAXO II"
            },
            {
                "fabricanteId": "126638",
                "laboratorio": "GLENMARK II",
                "fabricanteNome": "GLENMARK FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "GLENMARK II"
            },
            {
                "fabricanteId": "27371",
                "laboratorio": "GLENMARK",
                "fabricanteNome": "GLENMARK FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "GLENMARK"
            },
            {
                "fabricanteId": "492469",
                "laboratorio": "301481",
                "fabricanteNome": "GRIFOLS BRASIL LTDA",
                "fabricanteNomeAbreviado": "301481"
            },
            {
                "fabricanteId": "145701",
                "laboratorio": "GRUNENTHAL",
                "fabricanteNome": "GRUNENTHAL DO BRASIL FARM LTDA",
                "fabricanteNomeAbreviado": "GRUNENTHAL"
            },
            {
                "fabricanteId": "306308",
                "laboratorio": "300937",
                "fabricanteNome": "GRUNENTHAL DO BRASIL FARMACEUTICA L",
                "fabricanteNomeAbreviado": "300937"
            },
            {
                "fabricanteId": "317198",
                "laboratorio": "300980",
                "fabricanteNome": "HALEON BRASIL DISTRIBUIDORA LTDA",
                "fabricanteNomeAbreviado": "300980"
            },
            {
                "fabricanteId": "472141",
                "laboratorio": "301448",
                "fabricanteNome": "INNOVAPHARMA BRASIL FARMACEUTICA LT",
                "fabricanteNomeAbreviado": "301448"
            },
            {
                "fabricanteId": "412263",
                "laboratorio": "INNOVATIVE",
                "fabricanteNome": "INNOVATIVE MEDICINES BRASIL SP DIST",
                "fabricanteNomeAbreviado": "INNOVATIVE"
            },
            {
                "fabricanteId": "1020",
                "laboratorio": "JANSSEN",
                "fabricanteNome": "JANSSEN-CILAG FARM LT",
                "fabricanteNomeAbreviado": "JANSSEN"
            },
            {
                "fabricanteId": "100629",
                "laboratorio": "JOHNSON & JO",
                "fabricanteNome": "JOHNSON & JOHNSON BRASIL IND LTDA",
                "fabricanteNomeAbreviado": "JOHNSON & JO"
            },
            {
                "fabricanteId": "290134",
                "laboratorio": "JOHNSON &",
                "fabricanteNome": "JOHNSON & JOHNSON BRASIL IND LTDA",
                "fabricanteNomeAbreviado": "JOHNSON &"
            },
            {
                "fabricanteId": "1029",
                "laboratorio": "SERVIER",
                "fabricanteNome": "LAB SERVIER DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "SERVIER"
            },
            {
                "fabricanteId": "14441",
                "laboratorio": "LAB.BERGAMO",
                "fabricanteNome": "LABORATORIO QUIMICO FARM BERGAMO LT",
                "fabricanteNomeAbreviado": "LAB.BERGAMO"
            },
            {
                "fabricanteId": "290012",
                "laboratorio": "LAB TEUTO",
                "fabricanteNome": "LABORATORIO TEUTO BRASILEIRO S",
                "fabricanteNomeAbreviado": "LAB TEUTO"
            },
            {
                "fabricanteId": "27165",
                "laboratorio": "FERRING",
                "fabricanteNome": "LABORATORIOS FERRING LTDA",
                "fabricanteNomeAbreviado": "FERRING"
            },
            {
                "fabricanteId": "156505",
                "laboratorio": "FERRING II",
                "fabricanteNome": "LABORATORIOS FERRING LTDA",
                "fabricanteNomeAbreviado": "FERRING II"
            },
            {
                "fabricanteId": "346997",
                "laboratorio": "FERRING VI",
                "fabricanteNome": "LABORATORIOS FERRING LTDA",
                "fabricanteNomeAbreviado": "FERRING VI"
            },
            {
                "fabricanteId": "179119",
                "laboratorio": "PFIZER-ITAP",
                "fabricanteNome": "LABORATORIOS PFIZER LT",
                "fabricanteNomeAbreviado": "PFIZER-ITAP"
            },
            {
                "fabricanteId": "1026",
                "laboratorio": "PFIZER",
                "fabricanteNome": "LABORATORIOS PFIZER LTDA",
                "fabricanteNomeAbreviado": "PFIZER"
            },
            {
                "fabricanteId": "293817",
                "laboratorio": "PIERRE FABRE",
                "fabricanteNome": "LABORATORIOS PIERRE FABRE DO BRASIL",
                "fabricanteNomeAbreviado": "PIERRE FABRE"
            },
            {
                "fabricanteId": "356676",
                "laboratorio": "301165",
                "fabricanteNome": "LIBBS FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "301165"
            },
            {
                "fabricanteId": "144317",
                "laboratorio": "LIBBS III",
                "fabricanteNome": "LIBBS FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "LIBBS III"
            },
            {
                "fabricanteId": "23863",
                "laboratorio": "LIBBS",
                "fabricanteNome": "LIBBS FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "LIBBS"
            },
            {
                "fabricanteId": "1027",
                "laboratorio": "SCHERING PL.",
                "fabricanteNome": "MANTECORP IND QUIM E FARM LT",
                "fabricanteNomeAbreviado": "SCHERING PL."
            },
            {
                "fabricanteId": "443506",
                "laboratorio": "MAWDSLEYS",
                "fabricanteNome": "MAWDSLEYS PHARMACEUTICALS DO BRASIL",
                "fabricanteNomeAbreviado": "MAWDSLEYS"
            },
            {
                "fabricanteId": "289995",
                "laboratorio": "MEDLEY COML E LOG LT",
                "fabricanteNome": "MEDLEY COMERCIAL E LOGISTICA LTDA",
                "fabricanteNomeAbreviado": "MEDLEY COML E LOG LT"
            },
            {
                "fabricanteId": "321503",
                "laboratorio": "300996",
                "fabricanteNome": "MEDLEY FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "300996"
            },
            {
                "fabricanteId": "123378",
                "laboratorio": "MERCK S/AIII",
                "fabricanteNome": "MERCK S/A",
                "fabricanteNomeAbreviado": "MERCK S/AIII"
            },
            {
                "fabricanteId": "14267",
                "laboratorio": "MERCK S/A",
                "fabricanteNome": "MERCK SA",
                "fabricanteNomeAbreviado": "MERCK S/A"
            },
            {
                "fabricanteId": "78449",
                "laboratorio": "SCHERING-GO",
                "fabricanteNome": "MERCK SHARP & DOHME FARMACEUTICA LT",
                "fabricanteNomeAbreviado": "SCHERING-GO"
            },
            {
                "fabricanteId": "1021",
                "laboratorio": "MERCK SHARP",
                "fabricanteNome": "MERCK SHARP DOHME",
                "fabricanteNomeAbreviado": "MERCK SHARP"
            },
            {
                "fabricanteId": "290285",
                "laboratorio": "MOKSHA801",
                "fabricanteNome": "MOKSHA8 BR IND E COM DE MEDICAMENTO",
                "fabricanteNomeAbreviado": "MOKSHA801"
            },
            {
                "fabricanteId": "290236",
                "laboratorio": "MOKSHA8",
                "fabricanteNome": "MOKSHA8 BRASIL DISTRIB REP MED LTDA",
                "fabricanteNomeAbreviado": "MOKSHA8"
            },
            {
                "fabricanteId": "255819",
                "laboratorio": "MUNDIPHARMA-",
                "fabricanteNome": "MUNDIPHARMA BRASIL PROD MED E FA",
                "fabricanteNomeAbreviado": "MUNDIPHARMA-"
            },
            {
                "fabricanteId": "181047",
                "laboratorio": "MUNDIPHARMA",
                "fabricanteNome": "MUNDIPHARMA BRASIL PROD MED FARM",
                "fabricanteNomeAbreviado": "MUNDIPHARMA"
            },
            {
                "fabricanteId": "306084",
                "laboratorio": "300930",
                "fabricanteNome": "MUNDIPHARMA BRASIL PRODS MEDICOS E",
                "fabricanteNomeAbreviado": "300930"
            },
            {
                "fabricanteId": "429383",
                "laboratorio": "301361",
                "fabricanteNome": "MYLAN BRASIL DISTR DE MEDICAMENTOS",
                "fabricanteNomeAbreviado": "301361"
            },
            {
                "fabricanteId": "329161",
                "laboratorio": "301015",
                "fabricanteNome": "MYLAN BRASIL DISTRIB DE MEDICAMENTO",
                "fabricanteNomeAbreviado": "301015"
            },
            {
                "fabricanteId": "336743",
                "laboratorio": "NATCOFARMA",
                "fabricanteNome": "NATCOFARMA DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "NATCOFARMA"
            },
            {
                "fabricanteId": "280953",
                "laboratorio": "NOVARTIS GO",
                "fabricanteNome": "NOVARTIS BIOCIENCIAS S A",
                "fabricanteNomeAbreviado": "NOVARTIS GO"
            },
            {
                "fabricanteId": "288991",
                "laboratorio": "NOVARTIS SP",
                "fabricanteNome": "NOVARTIS BIOCIENCIAS S/A",
                "fabricanteNomeAbreviado": "NOVARTIS SP"
            },
            {
                "fabricanteId": "177549",
                "laboratorio": "ALCON II",
                "fabricanteNome": "NOVARTIS BIOCIENCIAS SA",
                "fabricanteNomeAbreviado": "ALCON II"
            },
            {
                "fabricanteId": "1023",
                "laboratorio": "NOVARTIS",
                "fabricanteNome": "NOVARTIS BIOCIENCIAS SA",
                "fabricanteNomeAbreviado": "NOVARTIS"
            },
            {
                "fabricanteId": "20060",
                "laboratorio": "NOVO NORD II",
                "fabricanteNome": "NOVO NORDISK FARMACEUTICA DO BRASIL",
                "fabricanteNomeAbreviado": "NOVO NORD II"
            },
            {
                "fabricanteId": "358750",
                "laboratorio": "301180",
                "fabricanteNome": "NOVO NORDISK FARMACEUTICA DO BRASIL",
                "fabricanteNomeAbreviado": "301180"
            },
            {
                "fabricanteId": "467134",
                "laboratorio": "301446",
                "fabricanteNome": "OPELLA HEALTHCARE BRAZIL LTDA",
                "fabricanteNomeAbreviado": "301446"
            },
            {
                "fabricanteId": "78450",
                "laboratorio": "MERCK - GO",
                "fabricanteNome": "ORGANON FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "MERCK - GO"
            },
            {
                "fabricanteId": "1033",
                "laboratorio": "WYETH",
                "fabricanteNome": "PFIZER BRASIL LTDA",
                "fabricanteNomeAbreviado": "WYETH"
            },
            {
                "fabricanteId": "342857",
                "laboratorio": "PINT PHARMA",
                "fabricanteNome": "PINT PHARMA PROD MED HOSP E FARM LT",
                "fabricanteNomeAbreviado": "PINT PHARMA"
            },
            {
                "fabricanteId": "14845",
                "laboratorio": "ROCHE - GO",
                "fabricanteNome": "PROD ROCHE QUIM FARM S A",
                "fabricanteNomeAbreviado": "ROCHE - GO"
            },
            {
                "fabricanteId": "351658",
                "laboratorio": "301098",
                "fabricanteNome": "PROHOSP DISTRIBUIDORA DE MEDICAM LT",
                "fabricanteNomeAbreviado": "301098"
            },
            {
                "fabricanteId": "404690",
                "laboratorio": "301310",
                "fabricanteNome": "PTC FARMACEUTICA DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "301310"
            },
            {
                "fabricanteId": "373386",
                "laboratorio": "301220",
                "fabricanteNome": "RECORDATI RARE DISEASES COM DE MEDI",
                "fabricanteNomeAbreviado": "301220"
            },
            {
                "fabricanteId": "290684",
                "laboratorio": "SANDOZ01",
                "fabricanteNome": "SANDOZ DO BRASIL IND FARMACEUTICA L",
                "fabricanteNomeAbreviado": "SANDOZ01"
            },
            {
                "fabricanteId": "16085",
                "laboratorio": "SANDOZ II",
                "fabricanteNome": "SANDOZ DO BRASIL IND.FARM.",
                "fabricanteNomeAbreviado": "SANDOZ II"
            },
            {
                "fabricanteId": "159245",
                "laboratorio": "SANOFI LOUVE",
                "fabricanteNome": "SANOFI AVENTIS FARM LTDA",
                "fabricanteNomeAbreviado": "SANOFI LOUVE"
            },
            {
                "fabricanteId": "1011",
                "laboratorio": "SANOFI SUZAN",
                "fabricanteNome": "SANOFI AVENTIS FARM LTDA",
                "fabricanteNomeAbreviado": "SANOFI SUZAN"
            },
            {
                "fabricanteId": "33444",
                "laboratorio": "SANOFI II",
                "fabricanteNome": "SANOFI AVENTIS FARM LTDA",
                "fabricanteNomeAbreviado": "SANOFI II"
            },
            {
                "fabricanteId": "321502",
                "laboratorio": "300995",
                "fabricanteNome": "SANOFI MEDLEY FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "300995"
            },
            {
                "fabricanteId": "18336",
                "laboratorio": "SANOFI-AVENT",
                "fabricanteNome": "SANOFI-AVENTIS FARMACEUTICA LTDA.",
                "fabricanteNomeAbreviado": "SANOFI-AVENT"
            },
            {
                "fabricanteId": "1030",
                "laboratorio": "SANOFI",
                "fabricanteNome": "SANOFI-SYNTHELABO LTDA",
                "fabricanteNomeAbreviado": "SANOFI"
            },
            {
                "fabricanteId": "33515",
                "laboratorio": "SCHERING II",
                "fabricanteNome": "SCHERING PLOUGH IND FARMACEUTICA LT",
                "fabricanteNomeAbreviado": "SCHERING II"
            },
            {
                "fabricanteId": "298101",
                "laboratorio": "SHIRE01",
                "fabricanteNome": "SHIRE FARMACEUTICA BRASIL LTDA",
                "fabricanteNomeAbreviado": "SHIRE01"
            },
            {
                "fabricanteId": "115648",
                "laboratorio": "SHIRE IV",
                "fabricanteNome": "SHIRE FARMACEUTICA BRASIL LTDA",
                "fabricanteNomeAbreviado": "SHIRE IV"
            },
            {
                "fabricanteId": "59854",
                "laboratorio": "SHIRE",
                "fabricanteNome": "SHIRE FARMACEUTICA BRASIL LTDA",
                "fabricanteNomeAbreviado": "SHIRE"
            },
            {
                "fabricanteId": "70767",
                "laboratorio": "TKS FARMACEU",
                "fabricanteNome": "SUN FARMACEUTICA DO BRASIL LTDA",
                "fabricanteNomeAbreviado": "TKS FARMACEU"
            },
            {
                "fabricanteId": "290276",
                "laboratorio": "SUPERA RX",
                "fabricanteNome": "SUPERA RX MEDICAMENTOS LTDA",
                "fabricanteNomeAbreviado": "SUPERA RX"
            },
            {
                "fabricanteId": "386583",
                "laboratorio": "301034",
                "fabricanteNome": "SUPERA RX MEDICAMENTOS LTDA",
                "fabricanteNomeAbreviado": "301034"
            },
            {
                "fabricanteId": "181506",
                "laboratorio": "TAKEDA-SP",
                "fabricanteNome": "TAKEDA DISTRIBUIDORA LT",
                "fabricanteNomeAbreviado": "TAKEDA-SP"
            },
            {
                "fabricanteId": "289981",
                "laboratorio": "TAKEDA DISTRIBUIDORA",
                "fabricanteNome": "TAKEDA DISTRIBUIDORA LTDA",
                "fabricanteNomeAbreviado": "TAKEDA DISTRIBUIDORA"
            },
            {
                "fabricanteId": "56584",
                "laboratorio": "TAKEDA",
                "fabricanteNome": "TAKEDA DISTRIBUIDORA LTDA",
                "fabricanteNomeAbreviado": "TAKEDA"
            },
            {
                "fabricanteId": "118869",
                "laboratorio": "TAKEDA II",
                "fabricanteNome": "TAKEDA PHARMA LTDA",
                "fabricanteNomeAbreviado": "TAKEDA II"
            },
            {
                "fabricanteId": "355698",
                "laboratorio": "301155",
                "fabricanteNome": "TEVA FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "301155"
            },
            {
                "fabricanteId": "150772",
                "laboratorio": "MEIZLER - SC",
                "fabricanteNome": "UCB BIOPHARMA LTDA",
                "fabricanteNomeAbreviado": "MEIZLER - SC"
            },
            {
                "fabricanteId": "40832",
                "laboratorio": "UCI",
                "fabricanteNome": "UCI FARMA IND FARM LT",
                "fabricanteNomeAbreviado": "UCI"
            },
            {
                "fabricanteId": "290206",
                "laboratorio": "UQ ANDROME",
                "fabricanteNome": "UNIAO QUIM FARMACEUTICA S/A",
                "fabricanteNomeAbreviado": "UQ ANDROME"
            },
            {
                "fabricanteId": "137372",
                "laboratorio": "UNIAO QUIMIC",
                "fabricanteNome": "UNIAO QUIMICA FARMACEUTICA NACIONAL",
                "fabricanteNomeAbreviado": "UNIAO QUIMIC"
            },
            {
                "fabricanteId": "40833",
                "laboratorio": "UNITED MEDIC",
                "fabricanteNome": "UNITED MEDICAL LTDA",
                "fabricanteNomeAbreviado": "UNITED MEDIC"
            },
            {
                "fabricanteId": "50708",
                "laboratorio": "UNITED MED-2",
                "fabricanteNome": "UNITED MEDICAL LTDA",
                "fabricanteNomeAbreviado": "UNITED MED-2"
            },
            {
                "fabricanteId": "388123",
                "laboratorio": "UPJOHN",
                "fabricanteNome": "UPJOHN BRASIL IMP DIST MED LTDA",
                "fabricanteNomeAbreviado": "UPJOHN"
            },
            {
                "fabricanteId": "466693",
                "laboratorio": "301450",
                "fabricanteNome": "VERDEMED FARMACEUTICA LTDA",
                "fabricanteNomeAbreviado": "301450"
            },
            {
                "fabricanteId": "151709",
                "laboratorio": "ZAMBON - SP",
                "fabricanteNome": "ZAMBON LABORATORIOS FARM LTDA",
                "fabricanteNomeAbreviado": "ZAMBON - SP"
            },
            {
                "fabricanteId": "20986",
                "laboratorio": "ZAMBON",
                "fabricanteNome": "ZAMBON LABORATORIOS FARM LTDA",
                "fabricanteNomeAbreviado": "ZAMBON"
            },
            {
                "fabricanteId": "441538",
                "laboratorio": "301390",
                "fabricanteNome": "ZAMBON LABORATORIOS FARMACEUTICOS L",
                "fabricanteNomeAbreviado": "301390"
            }
        ]})
        return licitacaoApi.get('/Fabricante')
    }
}

export default new FabricanteService();