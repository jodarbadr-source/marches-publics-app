const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Marchés Publics Maroc</title>
<style>
body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; }
.header { background: #667eea; color: white; padding: 20px; text-align: center; }
.container { padding: 20px; max-width: 1200px; margin: 0 auto; }
.card { background: white; padding: 20px; margin-bottom: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
th { background: #667eea; color: white; }
.btn { background: #667eea; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; margin-right: 10px; }
.btn:hover { background: #5568d3; }
input, select { padding: 8px; margin: 5px; border: 1px solid #ddd; border-radius: 4px; }
</style>
</head>
<body>
<div class="header">
  <h1>🏛️ Marchés Publics Maroc</h1>
  <p>Gestion des appels d'offres</p>
</div>
<div class="container">
  <div class="card">
    <h2>📊 Tableau de bord</h2>
    <p>Total marchés: <span id="total">0</span> | Fournisseurs: <span id="fourn">0</span></p>
    <button class="btn" onclick="addDemo()">+ Données démo</button>
    <button class="btn" onclick="exportData()">📥 Exporter Excel</button>
  </div>
  
  <div class="card">
    <h2>📋 Marchés</h2>
    <input type="text" id="ref" placeholder="Référence">
    <input type="text" id="titre" placeholder="Titre du marché">
    <input type="text" id="acheteur" placeholder="Acheteur">
    <input type="date" id="date">
    <select id="cat">
      <option>BTP</option>
      <option>Informatique</option>
      <option>Fournitures</option>
      <option>Services</option>
    </select>
    <button class="btn" onclick="addMarche()">Ajouter</button>
    
    <table id="table">
      <tr>
        <th>Référence</th>
        <th>Titre</th>
        <th>Acheteur</th>
        <th>Date limite</th>
        <th>Catégorie</th>
      </tr>
    </table>
  </div>
</div>

<script>
let marches = [];
let fournisseurs = [
  {nom: 'Construction SA', cat: 'BTP'},
  {nom: 'InfoTech Maroc', cat: 'Informatique'},
  {nom: 'FourniPro', cat: 'Fournitures'}
];

function addMarche() {
  const m = {
    ref: document.getElementById('ref').value,
    titre: document.getElementById('titre').value,
    acheteur: document.getElementById('acheteur').value,
    date: document.getElementById('date').value,
    cat: document.getElementById('cat').value
  };
  marches.push(m);
  updateTable();
  updateStats();
}

function updateTable() {
  let html = '<tr><th>Référence</th><th>Titre</th><th>Acheteur</th><th>Date limite</th><th>Catégorie</th></tr>';
  marches.forEach(m => {
    html += '<tr><td>'+m.ref+'</td><td>'+m.titre+'</td><td>'+m.acheteur+'</td><td>'+m.date+'</td><td>'+m.cat+'</td></tr>';
  });
  document.getElementById('table').innerHTML = html;
}

function updateStats() {
  document.getElementById('total').textContent = marches.length;
  document.getElementById('fourn').textContent = fournisseurs.length;
}

function addDemo() {
  marches = [
    {ref: 'AO-2024-001', titre: 'Construction route Casa-Rabat', acheteur: 'Ministère TP', date: '2024-12-31', cat: 'BTP'},
    {ref: 'AO-2024-002', titre: 'Achat PC portable', acheteur: 'Ministère Éducation', date: '2024-11-15', cat: 'Informatique'},
    {ref: 'AO-2024-003', titre: 'Fourniture papier bureau', acheteur: 'Administration', date: '2024-10-30', cat: 'Fournitures'}
  ];
  updateTable();
  updateStats();
}

function exportData() {
  let csv = 'Reference,Titre,Acheteur,Date,Catégorie\\n';
  marches.forEach(m => {
    csv += m.ref+','+m.titre+','+m.acheteur+','+m.date+','+m.cat+'\\n';
  });
  const blob = new Blob([csv], {type: 'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'marches.csv';
  a.click();
}
</script>
</body>
</html>`)}`);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
