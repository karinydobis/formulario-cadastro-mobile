import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, "");
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
  let resto = 11 - (soma % 11);
  if (resto >= 10) resto = 0;
  if (resto !== parseInt(cpf.charAt(9))) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
  resto = 11 - (soma % 11);
  if (resto >= 10) resto = 0;
  if (resto !== parseInt(cpf.charAt(10))) return false;

  return true;
}

function calcularIdade(data) {
  const partes = data.split("/");
  if (partes.length !== 3) return null;
  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10) - 1;
  const ano = parseInt(partes[2], 10);

  const nascimento = new Date(ano, mes, dia);
  if (isNaN(nascimento)) return null;

  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  if (
    hoje.getMonth() < mes ||
    (hoje.getMonth() === mes && hoje.getDate() < dia)
  ) {
    idade--;
  }
  return idade;
}

export default function Formulario() {
  const [nome, setNome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [idade, setIdade] = useState(null);
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [celular, setCelular] = useState("");
  const [pai, setPai] = useState("");
  const [mae, setMae] = useState("");
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");


  const nomeValido = nome.trim().split(" ").length >= 2;
  const cpfValido = cpf ? validarCPF(cpf) : true;
  const telFixoValido = telefone
    ? /^\(\d{2}\) \d{4}-\d{4}$/.test(telefone)
    : true;
  const celularValido = celular
    ? /^\(\d{2}\) 9\d{4}-\d{4}$/.test(celular)
    : true;
  const cepValido = cep ? /^\d{5}-\d{3}$/.test(cep) || /^\d{8}$/.test(cep) : true;
  const emailValido = email
    ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    : true;
  const senhaValida =
    senha.length >= 8 &&
    /[A-Z]/.test(senha) &&
    /[a-z]/.test(senha) &&
    /\d/.test(senha) &&
    /[^A-Za-z0-9]/.test(senha);
  const senhaIgual = senha === confirmarSenha;


  const handleSubmit = () => {
    if (!nomeValido) return Alert.alert("Erro", "Digite nome e sobrenome");
    if (!cpfValido) return Alert.alert("Erro", "CPF inválido");
    if (!telFixoValido) return Alert.alert("Erro", "Telefone fixo inválido");
    if (!celularValido) return Alert.alert("Erro", "Celular inválido");
    if (!cepValido) return Alert.alert("Erro", "CEP inválido");
    if (!emailValido) return Alert.alert("Erro", "Email inválido");
    if (!senhaValida)
      return Alert.alert(
        "Erro",
        "Senha deve ter 8+ caracteres, maiúscula, minúscula, número e símbolo"
      );
    if (!senhaIgual) return Alert.alert("Erro", "Senhas não coincidem");
    if (idade !== null && idade < 18 && (!pai || !mae))
      return Alert.alert("Erro", "Menores de idade devem informar pai e mãe");


    Alert.alert("Sucesso", "Formulário enviado!");

    // Resetar campos
    setNome("");
    setNascimento("");
    setIdade(null);
    setCpf("");
    setTelefone("");
    setCelular("");
    setPai("");
    setMae("");
    setCep("");
    setEndereco("");
    setNumero("");
    setComplemento("");
    setCidade("");
    setEstado("");
    setEmail("");
    setSenha("");
    setConfirmarSenha("");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Informações Pessoais</Text>

      <Text>Nome Completo:</Text>
      <TextInput
        style={[styles.input, nome && !nomeValido ? styles.invalido : null]}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />
      {nome && !nomeValido && <Text style={styles.erro}>Digite nome e sobrenome</Text>}

      <Text>Data de Nascimento:</Text>
      <TextInput
        style={styles.input}
        placeholder="DD/MM/AAAA"
        value={nascimento}
        onChangeText={(v) => {
          setNascimento(v);
          setIdade(calcularIdade(v));
        }}
      />
      {idade !== null && <Text>Idade: {idade} anos</Text>}

      <Text>CPF:</Text>
      <TextInput
        style={[styles.input, cpf && !cpfValido ? styles.invalido : null]}
        placeholder="XXX.XXX.XXX-XX"
        value={cpf}
        onChangeText={setCpf}
      />
      {cpf && !cpfValido && <Text style={styles.erro}>CPF inválido</Text>}

      <Text>Telefone Fixo:</Text>
      <TextInput
        style={[styles.input, telefone && !telFixoValido ? styles.invalido : null]}
        placeholder="(11) 2345-6789"
        value={telefone}
        onChangeText={setTelefone}
      />
      {telefone && !telFixoValido && <Text style={styles.erro}>Telefone inválido</Text>}

      <Text>Celular:</Text>
      <TextInput
        style={[styles.input, celular && !celularValido ? styles.invalido : null]}
        placeholder="(11) 91234-5678"
        value={celular}
        onChangeText={setCelular}
      />
      {celular && !celularValido && <Text style={styles.erro}>Celular inválido</Text>}

      {idade !== null && idade < 18 && (
        <>
          <Text>Nome do Pai:</Text>
          <TextInput
            style={[styles.input, !pai ? styles.invalido : null]}
            placeholder="Digite o nome do pai"
            value={pai}
            onChangeText={setPai}
          />

          <Text>Nome da Mãe:</Text>
          <TextInput
            style={[styles.input, !mae ? styles.invalido : null]}
            placeholder="Digite o nome da mãe"
            value={mae}
            onChangeText={setMae}
          />
        </>
      )}

      <Text style={styles.titulo}>Endereço</Text>

      <Text>CEP:</Text>
      <TextInput
        style={[styles.input, cep && !cepValido ? styles.invalido : null]}
        placeholder="XXXXX-XXX"
        value={cep}
        onChangeText={setCep}
      />
      {cep && !cepValido && <Text style={styles.erro}>CEP inválido</Text>}

      <Text>Endereço:</Text>
      <TextInput style={styles.input} value={endereco} onChangeText={setEndereco} />

      <Text>Número:</Text>
      <TextInput style={styles.input} value={numero} onChangeText={setNumero} />

      <Text>Complemento:</Text>
      <TextInput
        style={styles.input}
        value={complemento}
        onChangeText={setComplemento}
      />

      <Text>Cidade:</Text>
      <TextInput style={styles.input} value={cidade} onChangeText={setCidade} />

      <Text>Estado:</Text>
      <TextInput style={styles.input} value={estado} onChangeText={setEstado} />

      <Text style={styles.titulo}>Informações da Conta</Text>

      <Text>Email:</Text>
      <TextInput
        style={[styles.input, email && !emailValido ? styles.invalido : null]}
        placeholder="usuario@dominio.com"
        value={email}
        onChangeText={setEmail}
      />
      {email && !emailValido && <Text style={styles.erro}>Email inválido</Text>}

      <Text>Senha:</Text>
      <TextInput
        style={[styles.input, senha && !senhaValida ? styles.invalido : null]}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />
      {senha && !senhaValida && (
        <Text style={styles.erro}>
          Senha deve ter 8+ caracteres, maiúscula, minúscula, número e símbolo
        </Text>
      )}

      <Text>Confirmar Senha:</Text>
      <TextInput
        style={[styles.input, confirmarSenha && !senhaIgual ? styles.invalido : null]}
        placeholder="Confirme sua senha"
        secureTextEntry
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
      />
      {confirmarSenha && !senhaIgual && <Text style={styles.erro}>As senhas não coincidem</Text>}

      <TouchableOpacity style={styles.botao} onPress={handleSubmit}>
        <Text style={styles.textoBotao}>Enviar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 5,
    padding: 8,
    marginBottom: 10,
  },
  invalido: {
    borderColor: "red",
  },
  erro: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
  },
  botao: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});