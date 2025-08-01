import '../styles/Certificazioni.css';


function Certificazioni() {
    const certificati = [
        'Cambridge English C1 Advanced (CAE)',
        'Japanese-Language Proficiency Test (JLPT) – Livello N4',
        'Front End Developer Certificate - Riverloop',
    ];


    return (
        <section className="certificazioni" id="certificazioni">
            <h2>Certificazioni</h2>
            <div className="cert-grid">
                {certificati.map((item, index) => (
                    <div key={index} className="cert-item">{item}</div>
                ))}
            </div>
        </section>
    );
}


export default Certificazioni;