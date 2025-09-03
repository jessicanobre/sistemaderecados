document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('recadoForm');
    const lista = document.getElementById('listaRecados');
  
    const toast = new bootstrap.Toast(document.getElementById('toastMsg'));
  
    const mostrarToast = (mensagem, tipo = 'success') => {
      const toastDiv = document.getElementById('toastMsg');
      toastDiv.classList.remove('bg-success', 'bg-danger');
      toastDiv.classList.add(tipo === 'success' ? 'bg-success' : 'bg-danger');
      toastDiv.querySelector('.toast-body').textContent = mensagem;
      toast.show();
    };
  
    const carregarRecados = () => {
      const recados = JSON.parse(localStorage.getItem('recados')) || [];
      lista.innerHTML = '';
      recados.forEach((recado, index) => {
        const item = document.createElement('li');
        item.className = 'list-group-item d-flex justify-content-between align-items-start';
        item.innerHTML = `
          <div class="me-3">
            <h6 class="mb-1"><strong>${recado.autor}</strong> → <strong>${recado.destinatario}</strong></h6>
            <p class="mb-1">${recado.texto}</p>
            <small class="text-muted">${recado.data}</small>
          </div>
          <button class="btn btn-sm btn-outline-danger" onclick="removerRecado(${index})">
            <i class="bi bi-trash"></i>
          </button>
        `;
        $(item).hide().fadeIn(400);
        lista.appendChild(item);
      });
    };
  
    const salvarRecado = (recado) => {
      const recados = JSON.parse(localStorage.getItem('recados')) || [];
      recados.push(recado);
      localStorage.setItem('recados', JSON.stringify(recados));
    };
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const autor = document.getElementById('autor').value.trim();
      const texto = document.getElementById('texto').value.trim();
      const destinatario = document.getElementById('destinatario').value.trim();
      const data = new Date().toLocaleString();
  
      if (!autor || !texto || !destinatario) {
        mostrarToast('Preencha todos os campos!', 'danger');
        return;
      }
  
      const novoRecado = { autor, texto, destinatario, data };
      salvarRecado(novoRecado);
      form.reset();
      carregarRecados();
      mostrarToast('Recado adicionado com sucesso!');
    });
  
    window.removerRecado = function(index) {
      const recados = JSON.parse(localStorage.getItem('recados')) || [];
      recados.splice(index, 1);
      localStorage.setItem('recados', JSON.stringify(recados));
      carregarRecados();
      mostrarToast('Recado removido.', 'danger');
    };
  
    carregarRecados();
  });
  