/// <reference types="cypress" />

describe('Testes para o Formulário de Cadastro', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve preencher e incluir um novo contato', () => {
        cy.get('input[placeholder="Nome"]').type('Thiago Adicionar')
        cy.get('input[placeholder="E-mail"]').type('thiagoadicionar@teste.com')
        cy.get('input[placeholder="Telefone"]').type('92 1111-2222')

        cy.get('.adicionar').click()
        cy.get('.contato').should('contain', 'Thiago Adicionar')
    })

    it('Deve alterar um contato existente', () => {
        cy.get('input[placeholder="Nome"]').type('Thiago Editar')
        cy.get('input[placeholder="E-mail"]').type('thiagoeditar@teste.com')
        cy.get('input[placeholder="Telefone"]').type('92 2222-3333')
        cy.get('.adicionar').click()

        cy.get('.contato').children().last().within(() => {
            cy.get('.edit').click()
        })
        
        cy.get('input[placeholder="Nome"]').clear().type('Thiago Editado')
        cy.get('input[placeholder="E-mail"]').clear().type('thiagoeditado@teste.com')
        cy.get('input[placeholder="Telefone"]').clear().type('92 3333-4444')
        cy.get('.alterar').click()
        cy.contains('.contato', 'Thiago Editado').should('exist')
    })

    it('Deve excluir um contato existente', () => {
        cy.get('input[placeholder="Nome"]').type('Thiago Apagar')
        cy.get('input[placeholder="E-mail"]').type('thiagoapagar@teste.com')
        cy.get('input[placeholder="Telefone"]').type('92 5555-6666')
        cy.get('.adicionar').click()

        cy.get('.contato').children().last().within(() => {
            cy.get('.delete').click()
        })

        cy.get('.contato').should('not.contain', 'Thiago Apagar')
    })
})