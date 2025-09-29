import { Alert } from 'react-native';

const API_URL = 'https://apiestoque.webapptech.site/api/produtos'; 

export const fetchProdutos = async (setRegistros) => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Erro ao buscar o produtos');
        }

        const dados = await response.json();
        console.log('Estoques recebidos da API:', dados);
        setRegistros(dados.data); // Verifique se "data.data" está correto conforme a estrutura da resposta
    } catch (error) {
        console.error('Erro ao buscar o Estoque:', error);
        throw error;
    }
};

export const createProdutos = async (produtoData) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(produtoData),
        });

        if (response.status === 204) {
            Alert.alert('Sucesso!', 'Cadastro realizado com sucesso');
            return {};
        }

        const textResponse = await response.text();
        console.log('Resposta bruta da API:', textResponse);

        let responseData;
        try {
            responseData = JSON.parse(textResponse);
        } catch (error) {
            console.warn('A resposta não é um JSON válido.');
            responseData = null;
        }

        if (!response.ok || !responseData) {
            throw new Error(responseData?.message || 'Erro desconhecido na API');
        }

        return responseData;
    } catch (error) {
        console.error('Erro ao cadastrar o Estoque:', error.message);
        Alert.alert('Erro ao cadastrar', `Detalhes: ${error.message}`);
        return null;
    }
};

export const deleteProdutos = async (produtoId, setRegistros) => {
    try {
        const response = await fetch(`https://apiestoque.webapptech.site/api/produtos/${produtoId}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            const responseData = await response.json();

            if (responseData.success) {
                Alert.alert('Sucesso!', responseData.message || 'Produto excluído com sucesso.');

                if (typeof setRegistros === 'function') {
                setRegistros((prevRegistros) => {
                    const novaLista = prevRegistros.filter((produto) => produto.id !== produtoId);
                    console.log('Nova lista de produtos:', novaLista);
                    return novaLista;
                });
            }
        } else {
            Alert.alert('Erro', responseData.message || 'Não foi possível excluir o produto.');
        }
        } else {

            let mensagemErro = 'Erro desconhecido ao excluir o produto';

            try {
                const texto = await response.text();
                const erroJson = JSON.parse(texto);
                mensagemErro = erroJSON?.message || mensagemErro;
            } catch (e) {
                console.warn('A resposta não é um JSON válido.');
            }

            throw new Error(mensagemErro);
        }
    } catch (error) {
        console.error('Erro ao excluir o produto:', error);
        Alert.alert('Erro ao excluir', `Detalhes: ${error.message}`);
    }
};

export const updateProdutos = async (produtoId, updatedData, navigation) => {
    try {
        const response = await fetch(`https://apiestoque.webapptech.site/api/produtos/${produtoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData),
        });

        console.log('Dados enviados:', updatedData);

        if (response.status === 200) {
            Alert.alert('Sucesso!', 'Estoque atualizado com sucesso!');
            navigation.navigate('Home');
        } else {
            const textResponse = await response.text();
            let responseData;
            try {
                responseData = JSON.parse(textResponse);
            } catch (error) {
                console.warn('A resposta não é um JSON válido.');
                responseData = null;
            }
            throw new Error(responseData?.message || 'Erro desconhecido ao atualizar o Estoque');
        }
    } catch (error) {
        console.error('Erro ao atualizar o Estoque:', error.message);
        Alert.alert('Erro ao atualizar', `Detalhes: ${error.message}`);
    }
};
