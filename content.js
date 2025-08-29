const LABORATORY_TESTS_MAP = {
    "U.Hemoglobina": "HB",
    "U.Hematocrito": "HTO",
    "U.Leucocitos": "LEU",
    "U.Linfocitos#": "LIN",
    "U.Neutrófilos #": "NEU",
    "U.Plaquetas": "PLQ",
    "U.Tiempo de Protrombina Venoso": "TP",
    "U.Tiempo de Tromboplastina Parcial": "TTP",
    "U.INR": "INR",
    "U.Dimero D en Plasma": "DD",
    "U.Fibrinógeno": "FIB",
    "U.Glucosa en Suero": "GLU",
    "U.Creatinina en Suero": "CR",
    "U.Nitrógeno de Urea en Suero": "BUN",
    "U.Sodio en Suero": "NA",
    "U.Potasio en Suero": "K",
    "U.Magnesio en suero": "MG",
    "U.Calcio en Suero": "CA",
    "U.Cloro en Suero": "CL",
    "U.Fósforo en suero": "FO",
    "U.Aspartato Amino Transferasa (AST/TGO)": "AST",
    "U.Deshidrogenasa láctica en Suero": "DHL",
    "U.Creatincinasa total": "CKT",
    "U.Bicarbonato": "HCO3",
    "U.Lactato": "LAC",
    "U.pH A": "PH",
    "U.pCO2 A": "PCO2",
    "U.pO2 A": "PO2",
    "U.HC03- A": "HCO3",
    "U.SO2c A": "SAT",
    "U.K+ A": "K",
    "U.Hemoglobina total A": "HB",
    "U.Péptido Natriurético tipo B (NT-Pro BNP)": "NTproBNP",
    "U.CA 125": "CA125",
    "U.Troponina T Alta Sensibilidad": "HSTN",
    "U.Creatincinasa fracción MB (CKMB)": "CKMB",
    "Sodio en orina": "NAu",
    "Potasio en orina": "Ku",
    "Deshidrogenasa láctica en líquido": "DHL-L",
    "Glucosa en líquidos": "GLU-L",
    "U.Proteína C reactiva de Alta Sensibilidad": "PCR",
    "U.Procalcitonina": "PCT",
    "Hemoglobina": "HB",
    "Hematocrito": "HTO",
    "Leucocitos": "LEU",
    "Linfocitos #": "LIN",
    "Neutrófilos #": "NEU",
    "Plaquetas": "PLQ",
    "Glucosa en suero": "GLU",
    "Creatinina en suero": "CR",
    "Nitrógeno de urea en suero": "BUN",
    "Sodio en suero": "NA",
    "Potasio en suero": "K",
    "Magnesio en suero": "MG",
    "Calcio en suero": "CA",
    "Cloro en suero": "CL",
    "Fósforo en suero": "FO",
    "Proteína C reactiva de Alta Sensibilidad": "PCR",
    "CA 125": "CA125",
    "Tiempo de Protrombina Venoso": "TP",
    "Tiempo de Tromboplastina Parcial activada": "TTP",
    "INR": "INR",
    "Ácido úrico en suero": "AU",
    "HG Glycohemoglobina HbA1c (%)": "HBA1C",
    "Tirotrofina (TSH)": "TSH",
    "Tiroxina (T4)": "T4",
    "Triyodotironina total (T3)": "T3T",
    "Colesterol HDL": "HDL",
    "Colesterol LDL": "LDL",
    "Triglicéridos": "TG",
    "Aspartato amino transferasa AST/TGO": "AST",
    "Alanin amino transferasa ALT/TGP": "ALT",
    "Bilirrubinas totales": "BT",
    "Bilirrubina directa": "BD",
    "Bilirrubina indirecta": "BI",
    "Fosfatasa alcalina": "FA",
    "Deshidrogenasa láctica en suero": "DHL",
    "Proteínas en suero": "PT",
    "Albúmina en suero": "ALB",
    "Ferritina en suero": "FERRITINA",
    "Hierro sérico total": "FE",
    "Hierro sérico, capacidad de fijación": "CTFF",
    "Hierro, % de saturación": "SATFE%",
};

function extractLabResultsByDate() {
    const headerColumns = document.querySelectorAll('th.footer');
    const columnsByDate = new Map();
    let mostRecentDate = null;

    headerColumns.forEach(header => {
        const titleText = header.getAttribute('title');
        if (titleText && titleText.includes('Fecha de activación')) {
            const dateMatch = titleText.match(/Fecha de activación: (\d{2})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2})/);
            if (dateMatch) {
                const [, day, month, year, hour, minute] = dateMatch;
                const dateObject = new Date(2000 + parseInt(year), parseInt(month) - 1, parseInt(day), 
                                         parseInt(hour), parseInt(minute));
                
                const dateString = `${day}/${month}/${year}`;
                const fullDateString = `${dateString} ${hour}:${minute}`;

                if (!mostRecentDate || dateObject > mostRecentDate) {
                    mostRecentDate = dateObject;
                }

                if (!columnsByDate.has(dateString)) {
                    columnsByDate.set(dateString, []);
                }
                columnsByDate.get(dateString).push({
                    header,
                    fullDateString,
                    dateObject,
                    columnIndex: Array.from(header.parentElement.children).indexOf(header)
                });
            }
        }
    });

    if (!mostRecentDate) {
        return "No se encontraron resultados";
    }

    const mostRecentDateString = `${mostRecentDate.getDate().toString().padStart(2, '0')}/${
        (mostRecentDate.getMonth() + 1).toString().padStart(2, '0')}/${
        mostRecentDate.getFullYear().toString().slice(-2)}`;

    const recentColumns = columnsByDate.get(mostRecentDateString) || [];
    if (recentColumns.length === 0) {
        return "No se encontraron resultados";
    }

    const tableRows = document.querySelectorAll('tr');
    const resultsByColumn = new Map();

    recentColumns.forEach(column => {
        const columnResults = [];
        
        tableRows.forEach(row => {
            const cell = row.children[column.columnIndex];
            if (cell && cell.hasAttribute('title')) {
                const cellTitle = cell.getAttribute('title');
                for (const [testName, abbreviation] of Object.entries(LABORATORY_TESTS_MAP)) {
                    const testRegex = new RegExp(`^${testName}(\\s|$)`);
                    if (testRegex.test(cellTitle)) {
                        const resultElement = cell.querySelector('.resultText');
                        if (resultElement) {
                            columnResults.push(`${abbreviation} ${resultElement.textContent}`);
                        }
                        break;
                    }
                }
            }
        });

        if (columnResults.length > 0) {
            resultsByColumn.set(column.fullDateString, columnResults);
        }
    });

    const formattedResults = Array.from(resultsByColumn.entries())
        .map(([date, results]) => `${date}: ${results.join(', ')}`)
        .join('\n');

    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = formattedResults;
    document.body.appendChild(tempTextArea);
    tempTextArea.select();
    document.execCommand('copy');
    document.body.removeChild(tempTextArea);

    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4285F4;
        color: white;
        padding: 10px 24px;
        border-radius: 4px;
        z-index: 10000;
        box-shadow: 0 1px 3px rgba(0,0,0,0.3);
        font-size: 14px;
        font-weight: 500;
        text-align: center;
        cursor: pointer;
        transition: background-color 0.3s ease;
        font-family: 'Roboto', sans-serif;
    `;
    notification.textContent = 'Resultados copiados :)';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);

    return formattedResults;
}

document.addEventListener('extractLabResults', () => {
    extractLabResultsByDate();
});