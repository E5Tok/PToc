describe('Formulario Registro Mercantil', () => {

  it('Llena el formulario de inscripción de comerciante individual', () => {
    cy.visit('https://servicios.registromercantil.gob.gt/formatoSolicitudes/Solicitudes/solicitud_inscrip_comerciante_individual_empresa');
    cy.wait(1500); // Espera a que cargue el NIT dinámico

    // ── Nombres ──────────────────────────────────────────
    cy.get('#P_NOMBRE').should('be.visible').type('Juan', { delay: 80 });
    cy.get('#S_NOMBRE').should('be.visible').type('Carlos', { delay: 80 });
    cy.get('#O_NOMBRE').should('be.visible').type('Luis', { delay: 80 });

    // ── Apellidos ─────────────────────────────────────────
    cy.get('#P_APELLIDO').should('be.visible').type('García', { delay: 80 });
    cy.get('#S_APELLIDO').should('be.visible').type('López', { delay: 80 });
    cy.get('#A_CASADA').should('be.visible').type('Martínez', { delay: 80 });

    // ── Edad ──────────────────────────────────────────────
    cy.get('#EDAD').should('be.visible').type('35', { delay: 80 });

    // ── Estado civil (dropdown) ───────────────────────────
    cy.get('#ESTADO_CIVIL').should('be.visible').select('Soltero');
    // Opciones disponibles: 'Soltero', 'Casado'

    // ── Nacionalidad ──────────────────────────────────────
    cy.get('#NACIONALIDAD').should('be.visible').type('Guatemalteco', { delay: 80 });

    // ── Profesión u Oficio ────────────────────────────────
    cy.get('#PROFESION').should('be.visible').type('Ingeniero', { delay: 80 });

    // ── Documento de identificación (radio buttons) ───────
    // Opción 1: Pasaporte
    // cy.get('input[value="PASAPORTE"]').check();

    // Opción 2: DPI (más común)
    cy.get('input[value="DPI"]').check();

    // ── Número de DPI o Pasaporte ─────────────────────────
    cy.get('#NIT').should('be.visible').type('1234567890101', { delay: 80 });

    // ── Teléfono y correo ─────────────────────────────────
    cy.get('#TELEFONO').should('be.visible').type('55551234', { delay: 80 });
    cy.get('#CORREO').should('be.visible').type('juan.garcia@correo.com', { delay: 80 });

    // ── Datos de la empresa ───────────────────────────────
    cy.get('#NOMBRE_COMERCIAL').should('be.visible').type('Empresa Ejemplo S.A.', { delay: 80 });
    cy.get('#DIRECCION').should('be.visible').type('5ta Avenida 10-50 Zona 1, Guatemala', { delay: 80 });
    cy.get('#OBJETO').should('be.visible').type('Venta de productos electrónicos', { delay: 80 });
  });

  it('Checkbutton - DemoQA', () => {
    cy.visit('https://demoqa.com/automation-practice-form');
    cy.wait(800);
    cy.get('label[for="gender-radio-1"]')
      .should('be.visible')
      .click();
  });

});